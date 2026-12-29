// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 Ben Gordon (Benji, @benjix)
//
// Agent States for iPhone and iPad, in SwiftUI. It runs the same drawing code as the web and draws it with Core Graphics.
//
//     AgentState("searching/matching", label: true, done: finished)
//
import SwiftUI
import JavaScriptCore

public struct AgentState: View {
    let name: String, size: CGFloat, label: Bool, done: Bool, cycle: Bool, color: Color, background: Color
    @StateObject private var model = Model()
    @Environment(\.colorScheme) private var scheme
    @Environment(\.accessibilityReduceMotion) private var calm

    /// - Parameters:
    ///   - name: Which one, like "matching", or "searching/matching" where two sets share a name.
    ///   - size: In points.
    ///   - label: Shows the word next to it, in the font around it.
    ///   - done: Set it to true and it plays its ending. Set it back and it goes to work again.
    ///   - cycle: Works, finishes, and starts over, for demos.
    ///   - background: What it sits on. Some shapes cut into others with it.
    public init(_ name: String, size: CGFloat = 32, label: Bool = false, done: Bool = false, cycle: Bool = false, color: Color = .primary, background: Color = Color(.systemBackground)) {
        (self.name, self.size, self.label, self.done, self.cycle, self.color, self.background) = (name, size, label, done, cycle, color, background)
    }

    public var body: some View {
        let word = Kit.shared.word(name)
        HStack(spacing: size * 0.25) {
            TimelineView(.animation(minimumInterval: nil, paused: model.rest)) { _ in
                Canvas { context, box in
                    context.withCGContext { cg in
                        model.draw(in: cg, size: min(box.width, box.height), name: name, done: done, cycle: cycle, calm: calm, ink: rgb(color), background: rgb(background))
                    }
                }
            }
            .frame(width: size, height: size)
            if label {
                HStack(spacing: 0) {
                    Text(word.stem)
                    ZStack(alignment: .leading) {
                        Text(word.working).opacity(model.finished ? 0 : 1).offset(y: model.finished && !calm ? -5 : 0)
                        Text(word.done).opacity(model.finished ? 1 : 0).offset(y: model.finished || calm ? 0 : 5)
                    }
                }
                .fixedSize()
                .foregroundColor(color)
                .animation(calm ? nil : .easeOut(duration: 0.25), value: model.finished)
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(word.stem + (model.finished ? word.done : word.working))
        .onChange(of: [name, "\(done)", "\(cycle)", "\(calm)", "\(scheme)", "\(color)", "\(background)", "\(size)"]) { _ in model.rest = false }
    }

    private func rgb(_ c: Color) -> [Int] {
        var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, a: CGFloat = 0
        UIColor(c).resolvedColor(with: UITraitCollection(userInterfaceStyle: scheme == .dark ? .dark : .light)).getRed(&r, green: &g, blue: &b, alpha: &a)
        return [r, g, b].map { Int((min(1, max(0, $0)) * 255).rounded()) }
    }

    @MainActor final class Model: ObservableObject {
        @Published var finished = false
        @Published var rest = false
        private var player: JSValue?, name = "", done = false

        func draw(in cg: CGContext, size: CGFloat, name: String, done: Bool, cycle: Bool, calm: Bool, ink: [Int], background: [Int]) {
            let now = CACurrentMediaTime()
            if player == nil || name != self.name { player = Kit.shared.player(name, now, done); self.name = name; self.done = done }
            else if done != self.done { player?.invokeMethod(done ? "finish" : "restart", withArguments: [now]); self.done = done }
            guard let player, let frame = Kit.shared.frame?.call(withArguments: [player, now, size, ink, background, cycle, calm]) else { return }
            Pen(cg).draw(frame.forProperty("ops")?.toArray() ?? [])
            let isDone = frame.forProperty("done")?.toBool() ?? false, isResting = frame.forProperty("rest")?.toBool() ?? false
            if isDone != finished || isResting != rest { DispatchQueue.main.async { self.finished = isDone; self.rest = isResting } }
        }
    }
}

/// The web version's code, running once for the whole app.
@MainActor final class Kit {
    static let shared = Kit()
    private let js = JSContext()!
    let frame: JSValue?
    private var words: [String: (stem: String, working: String, done: String)] = [:]

    private init() {
        #if SWIFT_PACKAGE
        let bundle = Bundle.module
        #else
        let bundle = Bundle.main
        #endif
        guard let url = bundle.url(forResource: "agent-states", withExtension: "js"), let code = try? String(contentsOf: url, encoding: .utf8) else {
            fatalError("agent-states: add agent-states.js to your app target, next to AgentState.swift")
        }
        js.exceptionHandler = { _, error in assertionFailure(error?.toString() ?? "agent-states") }
        let measure: @convention(block) (String, String) -> Double = { text, font in Double(CTLineGetTypographicBounds(Pen.line(text, font, Pen.black), nil, nil, nil)) }
        js.setObject(measure, forKeyedSubscript: "measure" as NSString)
        js.evaluateScript(code)
        js.evaluateScript(Self.recorder)
        frame = js.objectForKeyedSubscript("frame")
    }

    func player(_ name: String, _ now: Double, _ done: Bool) -> JSValue? { js.objectForKeyedSubscript("player")?.call(withArguments: [name, now, done]) }

    func word(_ name: String) -> (stem: String, working: String, done: String) {
        if let w = words[name] { return w }
        let a = js.objectForKeyedSubscript("word")?.call(withArguments: [name])?.toArray() as? [String] ?? [name, "", ""]
        words[name] = (a[0], a[1], a[2]); return words[name]!
    }

    /// Stands in for a web canvas: writes down every step, so Swift can draw them.
    private static let recorder = """
    var ops = [], ctx = { a: 1, was: [], measureText(t) { return { width: measure(t, this.f) }; } };
    for (const k of ['translate','scale','rotate','beginPath','closePath','moveTo','lineTo','quadraticCurveTo','bezierCurveTo','arc','arcTo','ellipse','rect','roundRect','fill','stroke','clip','fillRect','setLineDash','fillText'])
      ctx[k] = (...v) => { ops.push([k, ...v]); };
    ctx.save = () => { ctx.was.push([ctx.a, ctx.f]); ops.push(['save']); };
    ctx.restore = () => { [ctx.a, ctx.f] = ctx.was.pop(); ops.push(['restore']); };
    for (const k of ['fillStyle','strokeStyle','lineWidth','lineCap','lineJoin','textAlign','textBaseline']) Object.defineProperty(ctx, k, { set(v) { ops.push([k, v && v.g ? v.g : v]); } });
    Object.defineProperty(ctx, 'globalAlpha', { get() { return ctx.a; }, set(v) { ctx.a = v; ops.push(['globalAlpha', v]); } });
    Object.defineProperty(ctx, 'font', { set(v) { ctx.f = v; ops.push(['font', v]); } });
    for (const k of ['createLinearGradient','createRadialGradient']) ctx[k] = (...v) => { const g = [v, []]; return { g, addColorStop(at, c) { g[1].push([at, c]); } }; };
    function player(name, now, done) { return new AgentStates.Player(name, now, done); }
    function frame(p, now, size, color, background, cycle, calm) { ops = []; ctx.was = []; ctx.a = 1; const s = p.draw(ctx, now, { size, color, background, cycle, calm }); return { ops, done: s.done, rest: s.rest }; }
    function still(name, t, mode, size, color, background) { ops = []; ctx.was = []; ctx.a = 1; AgentStates.draw(ctx, name, t, { mode, size, color, background }); return ops; }
    function word(name) { const s = AgentStates.states.find(s => s.id === name) || AgentStates.states.filter(s => s.name === name).sort((a, b) => !a.done - !b.done)[0]; if (!s) throw Error('agent-states: there is no state called "' + name + '"');
      const a = s.working, b = s.done || a, k = s.done ? s.keep : a.length; return [a.slice(0, k), a.slice(k), b.slice(k)]; }
    """

    /// One frame at a set time, for tests.
    func still(_ name: String, _ time: Double, _ mode: String, size: CGFloat, ink: [Int], background: [Int]) -> [Any] {
        js.objectForKeyedSubscript("still")?.call(withArguments: [name, time, mode, size, ink, background])?.toArray() ?? []
    }
}

/// Draws a web canvas's steps with Core Graphics. Expects y to grow downward, as it does in UIKit and SwiftUI.
struct Pen {
    private enum Paint { case color(CGColor), gradient([CGFloat], CGGradient) }
    private struct Look { var move = CGAffineTransform.identity, fill = Paint.color(Pen.black), stroke = Paint.color(Pen.black), width: CGFloat = 1, dash: [CGFloat] = [], cap = CGLineCap.butt, join = CGLineJoin.miter, font = "", center = false, middle = false }
    static let black = CGColor(srgbRed: 0, green: 0, blue: 0, alpha: 1)
    let cg: CGContext
    init(_ cg: CGContext) { self.cg = cg }

    func draw(_ steps: [Any]) {
        var look = Look(), saved: [Look] = [], path = CGMutablePath()
        cg.saveGState(); defer { cg.restoreGState() }
        for case let step as [Any] in steps {
            guard let op = step.first as? String else { continue }
            let n = step.dropFirst().map { ($0 as? NSNumber).map { CGFloat(truncating: $0) } ?? 0 }, m = look.move
            switch op {
            case "save": saved.append(look); cg.saveGState()
            case "restore": if let last = saved.popLast() { look = last; cg.restoreGState() }
            case "translate": look.move = m.translatedBy(x: n[0], y: n[1])
            case "scale": look.move = m.scaledBy(x: n[0], y: n[1])
            case "rotate": look.move = m.rotated(by: n[0])
            case "globalAlpha": cg.setAlpha(n[0])
            case "fillStyle": look.fill = paint(step[1])
            case "strokeStyle": look.stroke = paint(step[1])
            case "lineWidth": look.width = n[0]
            case "lineCap": look.cap = ["round": .round, "square": .square][step[1] as? String] ?? .butt
            case "lineJoin": look.join = ["round": .round, "bevel": .bevel][step[1] as? String] ?? .miter
            case "setLineDash": look.dash = (step[1] as? [NSNumber] ?? []).map { CGFloat(truncating: $0) }
            case "font": look.font = step[1] as? String ?? ""
            case "textAlign": look.center = step[1] as? String == "center"
            case "textBaseline": look.middle = step[1] as? String == "middle"
            case "beginPath": path = CGMutablePath()
            case "closePath": if !path.isEmpty { path.closeSubpath() }
            case "moveTo": path.move(to: CGPoint(x: n[0], y: n[1]), transform: m)
            case "lineTo": if path.isEmpty { path.move(to: CGPoint(x: n[0], y: n[1]), transform: m) } else { path.addLine(to: CGPoint(x: n[0], y: n[1]), transform: m) }
            case "quadraticCurveTo": path.addQuadCurve(to: CGPoint(x: n[2], y: n[3]), control: CGPoint(x: n[0], y: n[1]), transform: m)
            case "bezierCurveTo": path.addCurve(to: CGPoint(x: n[4], y: n[5]), control1: CGPoint(x: n[0], y: n[1]), control2: CGPoint(x: n[2], y: n[3]), transform: m)
            case "arcTo": path.addArc(tangent1End: CGPoint(x: n[0], y: n[1]), tangent2End: CGPoint(x: n[2], y: n[3]), radius: n[4], transform: m)
            case "arc": arc(path, m.translatedBy(x: n[0], y: n[1]), n[2], n[3], n[4], n.count > 5 && n[5] != 0)
            case "ellipse": if n[2] > 0, n[3] > 0 { arc(path, m.translatedBy(x: n[0], y: n[1]).rotated(by: n[4]).scaledBy(x: 1, y: n[3] / n[2]), n[2], n[5], n[6], n.count > 7 && n[7] != 0) }
            case "rect": path.addRect(CGRect(x: n[0], y: n[1], width: n[2], height: n[3]), transform: m)
            case "roundRect":
                let box = CGRect(x: n[0], y: n[1], width: n[2], height: n[3]).standardized, r = max(0, min(n.count > 4 ? n[4] : 0, box.width / 2, box.height / 2))
                path.addPath(CGPath(roundedRect: box, cornerWidth: r, cornerHeight: r, transform: nil), transform: m)
            case "clip": cg.addPath(path); cg.clip(using: step.count > 1 && step[1] as? String == "evenodd" ? .evenOdd : .winding)
            case "fill": fill(path, look.fill, look, step.count > 1 && step[1] as? String == "evenodd")
            case "fillRect": let box = CGMutablePath(); box.addRect(CGRect(x: n[0], y: n[1], width: n[2], height: n[3]), transform: m); fill(box, look.fill, look, false)
            case "stroke":
                var back = m.inverted()   // the line is as wide as things are now, wherever the path was drawn
                guard look.width > 0, m.a * m.d - m.b * m.c != 0, let here = path.copy(using: &back) else { break }
                let dashed = look.dash.isEmpty ? here : here.copy(dashingWithPhase: 0, lengths: look.dash)
                var there = m
                if let shape = dashed.copy(strokingWithWidth: look.width, lineCap: look.cap, lineJoin: look.join, miterLimit: 10).copy(using: &there) { fill(shape, look.stroke, look, false) }
            case "fillText":
                guard case .color(let color) = look.fill, let text = step[1] as? String else { break }
                var up: CGFloat = 0, down: CGFloat = 0
                let line = Self.line(text, look.font, color), wide = CGFloat(CTLineGetTypographicBounds(line, &up, &down, nil))
                cg.saveGState(); cg.concatenate(m); cg.translateBy(x: n[1] - (look.center ? wide / 2 : 0), y: n[2] + (look.middle ? (up - down) / 2 : 0)); cg.scaleBy(x: 1, y: -1)
                cg.textMatrix = .identity; cg.textPosition = .zero; CTLineDraw(line, cg); cg.restoreGState()
            default: assertionFailure("agent-states: \(op) is not drawn yet")
            }
        }
    }

    private func arc(_ path: CGMutablePath, _ m: CGAffineTransform, _ r: CGFloat, _ from: CGFloat, _ to: CGFloat, _ back: Bool) {
        let turn = 2 * CGFloat.pi, whole = abs(to - from) > turn - 0.0001
        var sweep = (to - from).truncatingRemainder(dividingBy: turn)
        if whole { sweep = back ? -turn : turn } else if back, sweep > 0 { sweep -= turn } else if !back, sweep < 0 { sweep += turn }
        path.addRelativeArc(center: .zero, radius: max(0, r), startAngle: from, delta: sweep, transform: m)
    }

    private func fill(_ path: CGPath, _ paint: Paint, _ look: Look, _ evenOdd: Bool) {
        cg.addPath(path)
        switch paint {
        case .color(let c): cg.setFillColor(c); cg.fillPath(using: evenOdd ? .evenOdd : .winding)
        case .gradient(let p, let g):
            cg.saveGState(); cg.clip(using: evenOdd ? .evenOdd : .winding); cg.concatenate(look.move)
            let ends: CGGradientDrawingOptions = [.drawsBeforeStartLocation, .drawsAfterEndLocation]
            if p.count == 6 { cg.drawRadialGradient(g, startCenter: CGPoint(x: p[0], y: p[1]), startRadius: p[2], endCenter: CGPoint(x: p[3], y: p[4]), endRadius: p[5], options: ends) }
            else { cg.drawLinearGradient(g, start: CGPoint(x: p[0], y: p[1]), end: CGPoint(x: p[2], y: p[3]), options: ends) }
            cg.restoreGState()
        }
    }

    private func paint(_ v: Any) -> Paint {
        if let s = v as? String { return .color(Self.color(s)) }
        guard let g = v as? [Any], let p = g[0] as? [NSNumber], let stops = g[1] as? [[Any]] else { return .color(Self.black) }
        let colors = stops.map { Self.color($0[1] as? String ?? "") }, at = stops.map { CGFloat(truncating: $0[0] as? NSNumber ?? 0) }
        guard let made = CGGradient(colorsSpace: CGColorSpace(name: CGColorSpace.sRGB), colors: colors as CFArray, locations: at) else { return .color(Self.black) }
        return .gradient(p.map { CGFloat(truncating: $0) }, made)
    }

    // "rgba(255,255,255,1)"
    static func color(_ s: String) -> CGColor {
        let v = s.drop { $0 != "(" }.dropFirst().prefix { $0 != ")" }.split(separator: ",").compactMap { Double($0.trimmingCharacters(in: .whitespaces)) }
        guard v.count >= 3 else { return black }
        return CGColor(srgbRed: v[0] / 255, green: v[1] / 255, blue: v[2] / 255, alpha: v.count > 3 ? v[3] : 1)
    }

    // "700 23px ..."
    static func line(_ text: String, _ font: String, _ color: CGColor) -> CTLine {
        let p = font.split(separator: " "), weight = Double(p.first ?? "") ?? 400, size = p.count > 1 ? Double(p[1].dropLast(2)) ?? 10 : 10
        let f = UIFont.systemFont(ofSize: size, weight: weight >= 700 ? .bold : weight >= 600 ? .semibold : weight >= 500 ? .medium : .regular)
        return CTLineCreateWithAttributedString(NSAttributedString(string: text, attributes: [.font: f, NSAttributedString.Key(kCTForegroundColorAttributeName as String): color]))
    }
}
