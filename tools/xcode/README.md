# Xcode setup

The macOS and iOS native sources live in `native/engine/mac/` and `native/engine/ios/`.
Cocos generates the `.xcodeproj` or `.xcworkspace` under the platform build directory.

On macOS:

```sh
npm run xcode:macos:debug
npm run xcode:macos:release
npm run xcode:ios:debug
npm run xcode:ios:release
```

These commands run the full native compile, including `cocos make`, then open the generated Xcode project with `open -a Xcode`.
Use the Xcode scheme and destination for the device or simulator you want to run.
