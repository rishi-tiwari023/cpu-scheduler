# Publishing Guide

This document outlines the steps to publish the CPU Scheduler package to npm.

## Pre-Publishing Checklist

### ✅ Package Configuration
- [x] `package.json` properly configured with all metadata
- [x] Main entry point: `dist/index.js`
- [x] TypeScript definitions: `dist/index.d.ts`
- [x] Files to include: `dist/`, `README.md`, `LICENSE`
- [x] Repository and homepage URLs set
- [x] Keywords for discoverability added
- [x] MIT License included

### ✅ Code Quality
- [x] All 87 tests passing
- [x] TypeScript compilation successful
- [x] No linting errors
- [x] Code coverage > 87%
- [x] All algorithms implemented and tested

### ✅ Documentation
- [x] Comprehensive README.md with examples
- [x] API documentation complete
- [x] TypeScript usage examples
- [x] Performance comparison examples
- [x] Error handling documentation
- [x] CHANGELOG.md created

### ✅ Examples
- [x] Basic usage examples (JavaScript)
- [x] TypeScript usage examples
- [x] Performance comparison examples
- [x] All examples tested and working

## Publishing Steps

### 1. Build the Package
```bash
npm run build
```

### 2. Test the Build
```bash
npm test
npm run examples:basic
```

### 3. Login to npm (if not already logged in)
```bash
npm login
```

### 4. Publish the Package
```bash
npm publish
```

### 5. Verify Publication
```bash
npm view cpu-scheduler
```

## Post-Publishing

### 1. Create GitHub Release
- Tag the release: `git tag v1.0.0`
- Push tags: `git push origin v1.0.0`
- Create release on GitHub with changelog

### 2. Update Documentation
- Update README with npm install command
- Add badges for npm version, downloads, etc.
- Update examples to use published package

### 3. Monitor
- Check npm package page
- Monitor download statistics
- Watch for issues and feedback

## Package Information

- **Name**: cpu-scheduler
- **Version**: 1.0.0
- **Description**: A comprehensive npm package for CPU scheduling algorithms simulation
- **Keywords**: cpu, scheduling, algorithms, operating-system, simulation
- **License**: MIT
- **Author**: Rishi Tiwari
- **Repository**: https://github.com/rishi-tiwari023/cpu-scheduler

## Features Included

- 7 CPU Scheduling Algorithms (FCFS, SJF, SRTF, RR, Priority, MLQ, MLFQ)
- Complete metrics calculation (completion time, turnaround time, waiting time)
- Gantt chart generation
- TypeScript support with full type definitions
- 87 comprehensive tests with 87%+ coverage
- Zero dependencies
- Comprehensive documentation and examples

## Installation Command

```bash
npm install cpu-scheduler
```

## Usage

```javascript
const { scheduleFCFS, scheduleRoundRobin } = require('cpu-scheduler');

const processes = [
  { id: 1, arrivalTime: 0, burstTime: 5 },
  { id: 2, arrivalTime: 1, burstTime: 3 }
];

const result = scheduleFCFS(processes);
console.log(result);
```

The package is ready for publishing!
