#!/usr/bin/env node

const fs = require('fs')
const os = require('os')
const path = require('path')

const args = process.argv.slice(2)

function option(name) {
    const index = args.indexOf(name)
    return index === -1 ? undefined : args[index + 1]
}

function printUsage() {
    console.log(`Usage: platon-page install [options]

Options:
  --target <codex|claude>  Install target. Default: codex
  --dest <path>            Install directly into this directory
  --force                  Replace an existing destination
  --help                   Show this help message`)
}

if (args.includes('--help') || args.includes('-h')) {
    printUsage()
    process.exit(0)
}

const command = args[0] || 'install'
if (command !== 'install') {
    console.error(`Unknown command: ${command}`)
    printUsage()
    process.exit(1)
}

const target = option('--target') || 'codex'
if (!['codex', 'claude'].includes(target)) {
    console.error(`Unsupported target: ${target}. Use codex or claude.`)
    process.exit(1)
}

const source = path.resolve(__dirname, '..', 'platon-page')
const destination = option('--dest') || path.join(
    os.homedir(),
    target === 'codex' ? '.codex/skills/platon-page' : '.claude/skills/platon-page'
)

if (!fs.existsSync(source)) {
    console.error('The bundled platon-page skill is missing.')
    process.exit(1)
}

if (fs.existsSync(destination)) {
    if (!args.includes('--force')) {
        console.error(`Skill already exists at ${destination}. Re-run with --force to replace it.`)
        process.exit(1)
    }

    fs.rmSync(destination, { recursive: true, force: true })
}

fs.mkdirSync(path.dirname(destination), { recursive: true })
fs.cpSync(source, destination, { recursive: true })

console.log(`Installed platon-page for ${target} at ${destination}`)
console.log('Start a new session, then invoke $platon-page or make a natural Platon page request.')
