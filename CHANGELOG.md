# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-06

### Added
- **7 CPU Scheduling Algorithms**:
  - First Come First Served (FCFS)
  - Shortest Job First (SJF) - Non-preemptive
  - Shortest Remaining Time First (SRTF) - Preemptive
  - Round Robin (RR) with configurable time quantum
  - Priority Scheduling - Non-preemptive
  - Multi-Level Queue (MLQ) with configurable algorithms
  - Multi-Level Feedback Queue (MLFQ) with queue movement

- **Complete Metrics Calculation**:
  - Completion Time (CT)
  - Turnaround Time (TAT) = CT - Arrival Time
  - Waiting Time (WT) = TAT - Burst Time
  - Average Waiting Time
  - Average Turnaround Time

- **Rich Output Features**:
  - Gantt Chart generation for process execution timeline
  - Detailed process results with all metrics
  - Comprehensive averages calculation

- **TypeScript Support**:
  - Full type definitions for all interfaces
  - Strict type checking enabled
  - Complete IntelliSense support

- **Comprehensive Testing**:
  - 87 unit tests covering all algorithms
  - 87%+ test coverage across all modules
  - Edge case testing and error handling
  - Input validation testing

- **Utility Functions**:
  - Process sorting utilities (by arrival time, burst time, priority)
  - Input validation with detailed error messages
  - Gantt chart creation utilities
  - Calculation helper functions

- **Documentation**:
  - Comprehensive README with examples
  - API reference with all types and functions
  - Performance comparison examples
  - TypeScript usage examples
  - Error handling documentation

- **Examples and Demos**:
  - Basic usage examples (JavaScript)
  - TypeScript usage examples
  - Performance comparison examples
  - Algorithm characteristics analysis

### Technical Details
- **Zero Dependencies**: Lightweight package with no external dependencies
- **Node.js Support**: Compatible with Node.js 14.0.0+
- **TypeScript**: Built with TypeScript 5.0+ and strict settings
- **Testing**: Jest framework with comprehensive test suite
- **Build System**: TypeScript compilation with source maps and declarations
- **Package Management**: npm with proper package.json configuration

### Performance
- **Algorithm Efficiency**: Optimized implementations for all scheduling algorithms
- **Memory Usage**: Efficient memory usage with minimal allocations
- **Execution Speed**: Fast execution suitable for real-time simulations
- **Scalability**: Handles large process sets efficiently

### Quality Assurance
- **Code Quality**: Strict TypeScript settings with comprehensive type checking
- **Error Handling**: Robust input validation and error messages
- **Testing**: 87 tests with 87%+ coverage
- **Documentation**: Complete API documentation and examples
- **Examples**: Working examples for all algorithms and use cases

### API Design
- **Consistent Interface**: All algorithms follow the same input/output pattern
- **Type Safety**: Full TypeScript support with strict typing
- **Error Handling**: Comprehensive validation with descriptive error messages
- **Flexibility**: Support for different process types and configurations
- **Extensibility**: Easy to add new algorithms or modify existing ones

### Examples and Usage
- **Basic Examples**: Simple usage examples for all algorithms
- **Advanced Examples**: Complex scenarios and performance comparisons
- **TypeScript Examples**: Full TypeScript usage with type safety
- **Performance Analysis**: Comprehensive algorithm comparison tools
- **Error Handling**: Examples of proper error handling and validation

This is the initial release of the CPU Scheduler package, providing a complete solution for CPU scheduling algorithm simulation and analysis.
