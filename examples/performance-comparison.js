/**
 * Performance Comparison Examples for CPU Scheduler
 * 
 * This file demonstrates how to compare different scheduling algorithms
 * and analyze their performance characteristics.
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

console.log('📊 CPU Scheduler - Performance Comparison\n');

// Test scenarios
const scenarios = [
  {
    name: 'Short Burst Times',
    processes: [
      { id: 1, arrivalTime: 0, burstTime: 2 },
      { id: 2, arrivalTime: 1, burstTime: 1 },
      { id: 3, arrivalTime: 2, burstTime: 3 },
      { id: 4, arrivalTime: 3, burstTime: 1 }
    ]
  },
  {
    name: 'Mixed Burst Times',
    processes: [
      { id: 1, arrivalTime: 0, burstTime: 8 },
      { id: 2, arrivalTime: 1, burstTime: 2 },
      { id: 3, arrivalTime: 2, burstTime: 4 },
      { id: 4, arrivalTime: 3, burstTime: 1 },
      { id: 5, arrivalTime: 4, burstTime: 6 }
    ]
  },
  {
    name: 'Long Burst Times',
    processes: [
      { id: 1, arrivalTime: 0, burstTime: 10 },
      { id: 2, arrivalTime: 2, burstTime: 8 },
      { id: 3, arrivalTime: 4, burstTime: 6 },
      { id: 4, arrivalTime: 6, burstTime: 4 }
    ]
  },
  {
    name: 'Staggered Arrivals',
    processes: [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 5, burstTime: 3 },
      { id: 3, arrivalTime: 10, burstTime: 2 },
      { id: 4, arrivalTime: 15, burstTime: 4 }
    ]
  }
];

// Priority processes for priority scheduling
const priorityScenarios = [
  {
    name: 'High Priority Mix',
    processes: [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 1 },
      { id: 2, arrivalTime: 1, burstTime: 3, priority: 2 },
      { id: 3, arrivalTime: 2, burstTime: 2, priority: 1 },
      { id: 4, arrivalTime: 3, burstTime: 4, priority: 3 }
    ]
  },
  {
    name: 'Low Priority Mix',
    processes: [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 3 },
      { id: 2, arrivalTime: 1, burstTime: 3, priority: 2 },
      { id: 3, arrivalTime: 2, burstTime: 2, priority: 3 },
      { id: 4, arrivalTime: 3, burstTime: 4, priority: 1 }
    ]
  }
];

// Queue configurations
const mlqConfig = [
  { priority: 1, quantum: 2, algorithm: 'rr' },
  { priority: 2, quantum: 4, algorithm: 'fcfs' }
];

const mlfqConfig = [
  { priority: 1, quantum: 2, algorithm: 'rr' },
  { priority: 2, quantum: 4, algorithm: 'rr' },
  { priority: 3, quantum: 8, algorithm: 'fcfs' }
];

// Function to run all algorithms on a process set
function runAllAlgorithms(processes, priorityProcesses = null) {
  const results = {};
  
  // Basic algorithms
  results.FCFS = scheduleFCFS(processes);
  results.SJF = scheduleSJF(processes);
  results.SRTF = scheduleSRTF(processes);
  results.RR2 = scheduleRoundRobin(processes, 2);
  results.RR4 = scheduleRoundRobin(processes, 4);
  
  // Priority algorithm (if priority processes provided)
  if (priorityProcesses) {
    results.Priority = schedulePriority(priorityProcesses);
  }
  
  // Advanced algorithms
  results.MLQ = scheduleMLQ(processes, mlqConfig);
  results.MLFQ = scheduleMLFQ(processes, mlfqConfig);
  
  return results;
}

// Function to display comparison table
function displayComparison(scenarioName, results) {
  console.log(`\n📈 ${scenarioName}`);
  console.log('='.repeat(scenarioName.length + 3));
  console.log('Algorithm          | Avg Waiting Time | Avg Turnaround Time | Throughput');
  console.log('-------------------|------------------|---------------------|----------');
  
  Object.entries(results).forEach(([name, result]) => {
    const avgWT = result.averages.averageWaitingTime.toFixed(2).padEnd(16);
    const avgTAT = result.averages.averageTurnaroundTime.toFixed(2).padEnd(19);
    const throughput = (result.processes.length / Math.max(...result.processes.map(p => p.completionTime))).toFixed(3);
    console.log(`${name.padEnd(18)} | ${avgWT} | ${avgTAT} | ${throughput}`);
  });
}

// Function to find best algorithm
function findBestAlgorithm(results) {
  const bestWT = Math.min(...Object.values(results).map(r => r.averages.averageWaitingTime));
  const bestTAT = Math.min(...Object.values(results).map(r => r.averages.averageTurnaroundTime));
  
  const bestWTAlg = Object.entries(results).find(([_, r]) => r.averages.averageWaitingTime === bestWT)[0];
  const bestTATAlg = Object.entries(results).find(([_, r]) => r.averages.averageTurnaroundTime === bestTAT)[0];
  
  return { bestWTAlg, bestTATAlg, bestWT, bestTAT };
}

// Run comparisons for all scenarios
console.log('Running performance comparisons...\n');

scenarios.forEach(scenario => {
  const results = runAllAlgorithms(scenario.processes);
  displayComparison(scenario.name, results);
  
  const best = findBestAlgorithm(results);
  console.log(`\n🏆 Best for Waiting Time: ${best.bestWTAlg} (${best.bestWT.toFixed(2)})`);
  console.log(`🏆 Best for Turnaround Time: ${best.bestTATAlg} (${best.bestTAT.toFixed(2)})`);
});

// Run priority scenarios
console.log('\n🎯 Priority Scheduling Analysis');
console.log('================================');

priorityScenarios.forEach(scenario => {
  const results = runAllAlgorithms(scenario.processes, scenario.processes);
  displayComparison(scenario.name, results);
  
  const best = findBestAlgorithm(results);
  console.log(`\n🏆 Best for Waiting Time: ${best.bestWTAlg} (${best.bestWT.toFixed(2)})`);
  console.log(`🏆 Best for Turnaround Time: ${best.bestTATAlg} (${best.bestTAT.toFixed(2)})`);
});

// Quantum size analysis for Round Robin
console.log('\n⚙️  Round Robin Quantum Analysis');
console.log('==================================');

const testProcesses = [
  { id: 1, arrivalTime: 0, burstTime: 8 },
  { id: 2, arrivalTime: 1, burstTime: 4 },
  { id: 3, arrivalTime: 2, burstTime: 2 },
  { id: 4, arrivalTime: 3, burstTime: 6 }
];

const quantums = [1, 2, 4, 8];
console.log('Quantum | Avg Waiting Time | Avg Turnaround Time | Context Switches');
console.log('--------|------------------|---------------------|-----------------');

quantums.forEach(quantum => {
  const result = scheduleRoundRobin(testProcesses, quantum);
  const contextSwitches = result.ganttChart.length;
  const avgWT = result.averages.averageWaitingTime.toFixed(2).padEnd(16);
  const avgTAT = result.averages.averageTurnaroundTime.toFixed(2).padEnd(19);
  
  console.log(`${quantum.toString().padEnd(7)} | ${avgWT} | ${avgTAT} | ${contextSwitches}`);
});

// Algorithm characteristics summary
console.log('\n📋 Algorithm Characteristics Summary');
console.log('=====================================');
console.log('Algorithm | Preemptive | Starvation | Complexity | Best For');
console.log('----------|------------|------------|------------|----------');
console.log('FCFS      | No         | No         | O(n)       | Simple, fair');
console.log('SJF       | No         | Yes        | O(n²)      | Short jobs');
console.log('SRTF      | Yes        | Yes        | O(n²)      | Optimal waiting time');
console.log('RR        | Yes        | No         | O(n)       | Interactive systems');
console.log('Priority  | No         | Yes        | O(n²)      | Priority-based systems');
console.log('MLQ       | No         | Yes        | O(n)       | Different job types');
console.log('MLFQ      | Yes        | No         | O(n)       | Interactive + batch');

console.log('\n✅ Performance comparison completed!');
