// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "JavaDojo",
    platforms: [.macOS(.v13)],
    targets: [
        .executableTarget(
            name: "JavaDojo",
            path: "Sources/JavaDojo"
        )
    ]
)
