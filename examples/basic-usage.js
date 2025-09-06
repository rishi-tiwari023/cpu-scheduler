/**
 * Basic Usage Examples for CPU Scheduler
 * 
 * This file demonstrates how to use all 7 scheduling algorithms
 * with practical examples and performance comparisons.
 */

const {
  scheduleFCFS,
  scheduleSJF,
  scheduleSRTF,
  scheduleRoundRobin,
  schedulePriority,
  scheduleMLQ,
  scheduleMLFQ
} = require('../dist/index.js');

console.log('🚀 CPU Scheduler - Basic Usage Examples\n');

// Sample processes for demonstration
const processes = [
  { id: 1, arrivalTime: 0, burstTime: 5 },
  { id: 2, arrivalTime: 1, burstTime: 3 },
  { id: 3, arrivalTime: 2, burstTime: 2 },
  { id: 4, arrivalTime: 3, burstTime: 4 }
];

console.log('📋 Sample Processes:');
processes.forEach(p => {
  console.log(`  Process ${p.id}: Arrives at ${p.arrivalTime}, Burst time: ${p.burstTime}`);
});
console.log('');

// 1. First Come First Served (FCFS)
console.log('1️⃣ First Come First Served (FCFS)');
console.log('=====================================');
const fcfsResult = scheduleFCFS(processes);
console.log('Gantt Chart:');
fcfsResult.ganttChart.forEach(entry => {
  console.log(`  Process ${entry.processId}: ${entry.startTime} → ${entry.endTime}`);
});
console.log(`Average Waiting Time: ${fcfsResult.averages.averageWaitingTime.toFixed(2)}`);
console.log(`Average Turnaround Time: ${fcfsResult.averages.averageTurnaroundTime.toFixed(2)}\n`);

// 2. Shortest Job First (SJF)
console.log('2️⃣ Shortest Job First (SJF)');
console.log('==============================');
const sjfResult = scheduleSJF(processes);
console.log('Gantt Chart:');
sjfResult.ganttChart.forEach(entry => {
  console.log(`  Process ${entry.processId}: ${entry.startTime} → ${entry.endTime}`);
});
console.log(`Average Waiting Time: ${sjfResult.averages.averageWaitingTime.toFixed(2)}`);
console.log(`Average Turnaround Time: ${sjfResult.averages.averageTurnaroundTime.toFixed(2)}\n`);

// 3. Shortest Remaining Time First (SRTF)
console.log('3️⃣ Shortest Remaining Time First (SRTF)');
console.log('==========================================');
const srtfResult = scheduleSRTF(processes);
console.log('Gantt Chart:');
srtfResult.ganttChart.forEach(entry => {
  console.log(`  Process ${entry.processId}: ${entry.startTime} → ${entry.endTime}`);
});
console.log(`Average Waiting Time: ${srtfResult.averages.averageWaitingTime.toFixed(2)}`);
console.log(`Average Turnaround Time: ${srtfResult.averages.averageTurnaroundTime.toFixed(2)}\n`);

// 4. Round Robin
console.log('4️⃣ Round Robin (Quantum = 2)');
console.log('===============================');
const rrResult = scheduleRoundRobin(processes, 2);
console.log('Gantt Chart:');
rrResult.ganttChart.forEach(entry => {
  console.log(`  Process ${entry.processId}: ${entry.startTime} → ${entry.endTime}`);
});
console.log(`Average Waiting Time: ${rrResult.averages.averageWaitingTime.toFixed(2)}`);
console.log(`Average Turnaround Time: ${rrResult.averages.averageTurnaroundTime.toFixed(2)}\n`);

// 5. Priority Scheduling
console.log('5️⃣ Priority Scheduling');
console.log('=========================');
const priorityProcesses = [
  { id: 1, arrivalTime: 0, burstTime: 5, priority: 3 },
  { id: 2, arrivalTime: 1, burstTime: 3, priority: 1 },
  { id: 3, arrivalTime: 2, burstTime: 2, priority: 2 },
  { id: 4, arrivalTime: 3, burstTime: 4, priority: 1 }
];

console.log('Priority Processes:');
priorityProcesses.forEach(p => {
  console.log(`  Process ${p.id}: Arrives at ${p.arrivalTime}, Burst: ${p.burstTime}, Priority: ${p.priority}`);
});

const priorityResult = schedulePriority(priorityProcesses);
console.log('Gantt Chart:');
priorityResult.ganttChart.forEach(entry => {
  console.log(`  Process ${entry.processId}: ${entry.startTime} → ${entry.endTime}`);
});
console.log(`Average Waiting Time: ${priorityResult.averages.averageWaitingTime.toFixed(2)}`);
console.log(`Average Turnaround Time: ${priorityResult.averages.averageTurnaroundTime.toFixed(2)}\n`);

// 6. Multi-Level Queue (MLQ)
console.log('6️⃣ Multi-Level Queue (MLQ)');
console.log('=============================');
const mlqQueues = [
  { priority: 1, quantum: 2, algorithm: 'rr' },    // High priority: Round Robin
  { priority: 2, quantum: 4, algorithm: 'fcfs' }   // Low priority: FCFS
];

const mlqResult = scheduleMLQ(processes, mlqQueues);
console.log('Gantt Chart:');
mlqResult.ganttChart.forEach(entry => {
  console.log(`  Process ${entry.processId}: ${entry.startTime} → ${entry.endTime}`);
});
console.log(`Average Waiting Time: ${mlqResult.averages.averageWaitingTime.toFixed(2)}`);
console.log(`Average Turnaround Time: ${mlqResult.averages.averageTurnaroundTime.toFixed(2)}\n`);

// 7. Multi-Level Feedback Queue (MLFQ)
console.log('7️⃣ Multi-Level Feedback Queue (MLFQ)');
console.log('======================================');
const mlfqQueues = [
  { priority: 1, quantum: 2, algorithm: 'rr' },    // Highest priority
  { priority: 2, quantum: 4, algorithm: 'rr' },    // Medium priority
  { priority: 3, quantum: 8, algorithm: 'fcfs' }   // Lowest priority
];

const mlfqResult = scheduleMLFQ(processes, mlfqQueues);
console.log('Gantt Chart:');
mlfqResult.ganttChart.forEach(entry => {
  console.log(`  Process ${entry.processId}: ${entry.startTime} → ${entry.endTime}`);
});
console.log(`Average Waiting Time: ${mlfqResult.averages.averageWaitingTime.toFixed(2)}`);
console.log(`Average Turnaround Time: ${mlfqResult.averages.averageTurnaroundTime.toFixed(2)}\n`);

// Performance Comparison
console.log('📊 Performance Comparison');
console.log('==========================');
console.log('Algorithm          | Avg Waiting Time | Avg Turnaround Time');
console.log('-------------------|------------------|-------------------');
console.log(`FCFS               | ${fcfsResult.averages.averageWaitingTime.toFixed(2).padEnd(16)} | ${fcfsResult.averages.averageTurnaroundTime.toFixed(2)}`);
console.log(`SJF                | ${sjfResult.averages.averageWaitingTime.toFixed(2).padEnd(16)} | ${sjfResult.averages.averageTurnaroundTime.toFixed(2)}`);
console.log(`SRTF               | ${srtfResult.averages.averageWaitingTime.toFixed(2).padEnd(16)} | ${srtfResult.averages.averageTurnaroundTime.toFixed(2)}`);
console.log(`Round Robin (q=2)  | ${rrResult.averages.averageWaitingTime.toFixed(2).padEnd(16)} | ${rrResult.averages.averageTurnaroundTime.toFixed(2)}`);
console.log(`Priority           | ${priorityResult.averages.averageWaitingTime.toFixed(2).padEnd(16)} | ${priorityResult.averages.averageTurnaroundTime.toFixed(2)}`);
console.log(`MLQ                | ${mlqResult.averages.averageWaitingTime.toFixed(2).padEnd(16)} | ${mlqResult.averages.averageTurnaroundTime.toFixed(2)}`);
console.log(`MLFQ               | ${mlfqResult.averages.averageWaitingTime.toFixed(2).padEnd(16)} | ${mlfqResult.averages.averageTurnaroundTime.toFixed(2)}`);

console.log('\n✅ All examples completed successfully!');
