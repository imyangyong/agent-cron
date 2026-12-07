#!/usr/bin/env node
// @env node
import process from 'node:process'
import { hello } from './index'

process.stdout.write(`${hello()}\n`)
