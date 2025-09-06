import { scheduleSJF } from '../../src/algorithms/sjf';
import { Process } from '../../src/types';

describe('SJF Algorithm', () => {
  it('should schedule processes by shortest burst time', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 0, burstTime: 2 },
      { id: 3, arrivalTime: 0, burstTime: 3 }
    ];
    
    const result = scheduleSJF(processes);
    
    // Should execute in order: 2 (burst=2), 3 (burst=3), 1 (burst=5)
    expect(result.ganttChart[0]!.processId).toBe(2);
    expect(result.ganttChart[1]!.processId).toBe(3);
    expect(result.ganttChart[2]!.processId).toBe(1);
  });

  it('should handle processes with different arrival times', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 2, burstTime: 2 },
      { id: 3, arrivalTime: 1, burstTime: 3 }
    ];
    
    const result = scheduleSJF(processes);
    
    // At time 0: only process 1 available, execute it
    // At time 5: processes 2 and 3 available, execute 2 (shorter burst)
    // At time 7: process 3 available, execute it
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(2);
    expect(result.ganttChart[2]!.processId).toBe(3);
  });

  it('should calculate correct completion times', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 0, burstTime: 2 },
      { id: 3, arrivalTime: 0, burstTime: 3 }
    ];
    
    const result = scheduleSJF(processes);
    
    // Process 2: starts at 0, completes at 2
    expect(result.processes.find(p => p.id === 2)?.completionTime).toBe(2);
    
    // Process 3: starts at 2, completes at 5
    expect(result.processes.find(p => p.id === 3)?.completionTime).toBe(5);
    
    // Process 1: starts at 5, completes at 10
    expect(result.processes.find(p => p.id === 1)?.completionTime).toBe(10);
  });

  it('should calculate correct waiting times', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 0, burstTime: 2 },
      { id: 3, arrivalTime: 0, burstTime: 3 }
    ];
    
    const result = scheduleSJF(processes);
    
    // Process 2: arrives at 0, starts at 0, waits 0
    expect(result.processes.find(p => p.id === 2)?.waitingTime).toBe(0);
    
    // Process 3: arrives at 0, starts at 2, waits 2
    expect(result.processes.find(p => p.id === 3)?.waitingTime).toBe(2);
    
    // Process 1: arrives at 0, starts at 5, waits 5
    expect(result.processes.find(p => p.id === 1)?.waitingTime).toBe(5);
  });

  it('should handle processes arriving at different times', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 8 },
      { id: 2, arrivalTime: 1, burstTime: 4 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const result = scheduleSJF(processes);
    
    // At time 0: only process 1 available, start it
    // At time 1: process 2 arrives, but process 1 already started (non-preemptive)
    // At time 2: process 3 arrives, but process 1 still running
    // At time 8: process 1 completes, processes 2 and 3 available, choose 3 (shorter)
    // At time 10: process 3 completes, process 2 starts
    // At time 14: process 2 completes
    
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(3);
    expect(result.ganttChart[2]!.processId).toBe(2);
  });

  it('should handle single process', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const result = scheduleSJF(processes);
    
    expect(result.processes).toHaveLength(1);
    expect(result.processes[0]!.completionTime).toBe(5);
    expect(result.processes[0]!.waitingTime).toBe(0);
    expect(result.processes[0]!.turnaroundTime).toBe(5);
  });

  it('should handle processes with same burst time', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 3 },
      { id: 2, arrivalTime: 0, burstTime: 3 },
      { id: 3, arrivalTime: 0, burstTime: 3 }
    ];
    
    const result = scheduleSJF(processes);
    
    // Should execute in order of input when burst times are equal
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(2);
    expect(result.ganttChart[2]!.processId).toBe(3);
  });

  it('should throw error for invalid input', () => {
    expect(() => scheduleSJF([])).toThrow('At least one process is required');
    expect(() => scheduleSJF(null as any)).toThrow('Processes must be an array');
  });
});
