#!/usr/bin/env node
import path from 'node:path';
import dotenv from 'dotenv';
import sade from 'sade';

import { buildCmd } from './build.js';

const __dirname = import.meta.dirname;
dotenv.config({
	path: path.join(__dirname, '..', '.env'),
});

const prog = sade('privacy-pass-cli');

prog
	.command('build')
	.describe('Build the worker.')
	.option('--env', 'Environment', process.env.ENVIRONMENT ?? 'dev')
	.action(buildCmd);

prog.parse(process.argv);
