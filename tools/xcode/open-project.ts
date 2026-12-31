import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'

const platform = process.argv[2]
const mode = process.argv[3] ?? 'debug'

if (process.platform !== 'darwin') {
    throw new Error('Opening Xcode projects is only supported on macOS')
}
if (platform !== 'mac' && platform !== 'ios') {
    throw new Error('Usage: npx tsx tools/xcode/open-project.ts <mac|ios> [debug|release]')
}
if (mode !== 'debug' && mode !== 'release') {
    throw new Error('Mode must be debug or release')
}

const buildDir = platform === 'mac'
    ? (mode === 'release' ? 'build/mac-arm64-release' : 'build/mac')
    : 'build/ios'

function findProject(directory: string): string | undefined {
    if (!existsSync(directory)) return undefined
    const found: string[] = []

    function walk(path: string): void {
        for (const entry of readdirSync(path, { withFileTypes: true })) {
            const fullPath = join(path, entry.name)
            if (entry.isDirectory()) {
                if (entry.name.endsWith('.xcworkspace') || entry.name.endsWith('.xcodeproj')) {
                    found.push(fullPath)
                } else {
                    walk(fullPath)
                }
            }
        }
    }

    walk(directory)
    return found.find(path => path.endsWith('.xcworkspace'))
        ?? found.find(path => path.endsWith('.xcodeproj'))
}

const project = findProject(buildDir)
if (!project) {
    throw new Error(`No Xcode project or workspace was generated under ${buildDir}; run the matching Cocos build first`)
}

console.log(`Opening ${relative(process.cwd(), project)} in Xcode`)
execFileSync('open', ['-a', 'Xcode', project], { stdio: 'inherit' })
