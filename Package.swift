// swift-tools-version:5.7
import PackageDescription

let package = Package(
    name: "AgentStates",
    platforms: [.iOS(.v15)],
    products: [.library(name: "AgentStates", targets: ["AgentStates"])],
    targets: [.target(name: "AgentStates", path: ".", exclude: ["src", "test", "previews", "transparent", "dist/loaders", "index.html", "package.json", "README.md", "CONTRIBUTING.md", "LICENSE"], sources: ["ios"], resources: [.copy("dist/agent-states.js")])]
)
