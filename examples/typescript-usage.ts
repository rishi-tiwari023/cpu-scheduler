/**
 * TypeScript Usage Examples for CPU Scheduler
 * 
 * This file demonstrates TypeScript usage with full type safety
 * and demonstrates advanced features of the CPU Scheduler package.
 */

import {
  scheduleFCFS,
  scheduleSJF,
  scheduleSRTF,
  scheduleRoundRobin,
  schedulePriority,
  scheduleMLQ,
  scheduleMLFQ,
  Process,
  PriorityProcess,
  QueueConfig,
  SchedulingResult
} from '../dist/index';

console.log('🚀 CPU Scheduler - TypeScript Usage Examples\n');

// Define processes with full type safety
const processes: Process[] = [
  { id: 1, arrivalTime: 0, burstTime: 5 },
  { id: 2, arrivalTime: 1, burstTime: 3 },
  { id: 3, arrivalTime: 2, burstTime: 2 },
  { id: 4, arrivalTime: 3, burstTime: 4 }
];

// Define priority processes
const priorityProcesses: PriorityProcess[] = [
  { id: 1, arrivalTime: 0, burstTime: 5, priority: 3 },
  { id: 2, arrivalTime: 1, burstTime: 3, priority: 1 },
  { id: 3, arrivalTime: 2, burstTime: 2, priority: 2 },
  { id: 4, arrivalTime: 3, burstTime: 4, priority: 1 }
];

// Define queue configurations
const mlqQueues: QueueConfig[] = [
  { priority: 1, quantum: 2, algorithm: 'rr' },
  { priority: 2, quantum: 4, algorithm: 'fcfs' }
];

const mlfqQueues: QueueConfig[] = [
  { priority: 1, quantum: 2, algorithm: 'rr' },
  { priority: 2, quantum: 4, algorithm: 'rr' },
  { priority: 3, quantum: 8, algorithm: 'fcfs' }
];

// Function to display results with type safety
function displayResults(algorithmName: string, result: SchedulingResult): void {
  console.log(`${algorithmName} Results:`);
  console.log('==================');
  
  console.log('Process Details:');
  result.processes.forEach(process => {
    console.log(`  Process ${process.id}: CT=${process.completionTime}, TAT=${process.turnaroundTime}, WT=${process.waitingTime}`);
  });
  
  console.log(`\nAverages:`);
  console.log(`  Average Waiting Time: ${result.averages.averageWaitingTime.toFixed(2)}`);
  console.log(`  Average Turnaround Time: ${result.averages.averageTurnaroundTime.toFixed(2)}`);
  
  console.log('\nGantt Chart:');
  result.ganttChart.forEach(entry => {
    console.log(`  Process ${entry.processId}: ${entry.startTime} → ${entry.endTime}`);
  });
  console.log('');
}

// Function to compare algorithms
function compareAlgorithms(results: { name: string; result: SchedulingResult }[]): void {
  console.log('📊 Algorithm Comparison');
  console.log('========================');
  console.log('Algorithm          | Avg Waiting Time | Avg Turnaround Time');
  console.log('-------------------|------------------|-------------------');
  
  results.forEach(({ name, result }) => {
    const avgWT = result.averages.averageWaitingTime.toFixed(2).padEnd(16);
    const avgTAT = result.averages.averageTurnaroundTime.toFixed(2);
    console.log(`${name.padEnd(18)} | ${avgWT} | ${avgTAT}`);
  });
  console.log('');
}

// Run all algorithms
console.log('Running all scheduling algorithms...\n');

const fcfsResult = scheduleFCFS(processes);
const sjfResult = scheduleSJF(processes);
const srtfResult = scheduleSRTF(processes);
const rrResult = scheduleRoundRobin(processes, 2);
const priorityResult = schedulePriority(priorityProcesses);
const mlqResult = scheduleMLQ(processes, mlqQueues);
const mlfqResult = scheduleMLFQ(processes, mlfqQueues);

// Display individual results
displayResults('FCFS', fcfsResult);
displayResults('SJF', sjfResult);
displayResults('SRTF', srtfResult);
displayResults('Round Robin', rrResult);
displayResults('Priority', priorityResult);
displayResults('MLQ', mlqResult);
displayResults('MLFQ', mlfqResult);

// Compare all algorithms
const comparisonResults = [
  { name: 'FCFS', result: fcfsResult },
  { name: 'SJF', result: sjfResult },
  { name: 'SRTF', result: srtfResult },
  { name: 'Round Robin', result: rrResult },
  { name: 'Priority', result: priorityResult },
  { name: 'MLQ', result: mlqResult },
  { name: 'MLFQ', result: mlfqResult }
];

compareAlgorithms(comparisonResults);

// Advanced example: Custom analysis
console.log('🔍 Advanced Analysis');
console.log('====================');

// Find the most efficient algorithm for this workload
const bestWaitingTime = Math.min(...comparisonResults.map(r => r.result.averages.averageWaitingTime));
const bestTurnaroundTime = Math.min(...comparisonResults.map(r => r.result.averages.averageTurnaroundTime));

const bestWTAlgorithm = comparisonResults.find(r => r.result.averages.averageWaitingTime === bestWaitingTime);
const bestTATAlgorithm = comparisonResults.find(r => r.result.averages.averageTurnaroundTime === bestTurnaroundTime);

console.log(`Best for Waiting Time: ${bestWTAlgorithm?.name} (${bestWaitingTime.toFixed(2)})`);
console.log(`Best for Turnaround Time: ${bestTATAlgorithm?.name} (${bestTurnaroundTime.toFixed(2)})`);

// Error handling example
console.log('\n⚠️  Error Handling Examples');
console.log('============================');

try {
  scheduleFCFS([]);
} catch (error) {
  console.log(`Empty array error: ${(error as Error).message}`);
}

try {
  scheduleRoundRobin(processes, 0);
} catch (error) {
  console.log(`Invalid quantum error: ${(error as Error).message}`);
}

try {
  schedulePriority([{ id: 1, arrivalTime: 0, burstTime: 5 }] as PriorityProcess[]);
} catch (error) {
  console.log(`Missing priority error: ${(error as Error).message}`);
}

console.log('\n✅ TypeScript examples completed successfully!');
