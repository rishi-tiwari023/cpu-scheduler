import { schedulePriority } from '../../src/algorithms/priority';
import { PriorityProcess } from '../../src/types';

describe('Priority Algorithm', () => {
  it('should schedule processes by priority (lower number = higher priority)', () => {
    const processes: PriorityProcess[] = [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 3 },
      { id: 2, arrivalTime: 0, burstTime: 3, priority: 1 },
      { id: 3, arrivalTime: 0, burstTime: 2, priority: 2 }
    ];
    
    const result = schedulePriority(processes);
    
    // Should execute in priority order: 2 (priority 1), 3 (priority 2), 1 (priority 3)
    expect(result.ganttChart[0]!.processId).toBe(2);
    expect(result.ganttChart[1]!.processId).toBe(3);
    expect(result.ganttChart[2]!.processId).toBe(1);
  });

  it('should handle processes with different arrival times', () => {
    const processes: PriorityProcess[] = [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 2 },
      { id: 2, arrivalTime: 2, burstTime: 3, priority: 1 },
      { id: 3, arrivalTime: 4, burstTime: 2, priority: 1 }
    ];
    
    const result = schedulePriority(processes);
    
    // Process 1 starts at 0 (only one available)
    // At time 5, processes 2 and 3 available, both priority 1, choose 2 (first arrived)
    // At time 8, process 3 starts
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(2);
    expect(result.ganttChart[2]!.processId).toBe(3);
  });

  it('should calculate correct completion times', () => {
    const processes: PriorityProcess[] = [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 2 },
      { id: 2, arrivalTime: 0, burstTime: 3, priority: 1 }
    ];
    
    const result = schedulePriority(processes);
    
    // Process 2 (priority 1) should complete first
    expect(result.processes.find(p => p.id === 2)?.completionTime).toBe(3);
    expect(result.processes.find(p => p.id === 1)?.completionTime).toBe(8);
  });

  it('should calculate correct waiting times', () => {
    const processes: PriorityProcess[] = [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 2 },
      { id: 2, arrivalTime: 0, burstTime: 3, priority: 1 }
    ];
    
    const result = schedulePriority(processes);
    
    // Process 2: arrives at 0, starts at 0, waits 0
    // Process 1: arrives at 0, starts at 3, waits 3
    expect(result.processes.find(p => p.id === 2)?.waitingTime).toBe(0);
    expect(result.processes.find(p => p.id === 1)?.waitingTime).toBe(3);
  });

  it('should handle processes with same priority', () => {
    const processes: PriorityProcess[] = [
      { id: 1, arrivalTime: 0, burstTime: 3, priority: 1 },
      { id: 2, arrivalTime: 1, burstTime: 2, priority: 1 },
      { id: 3, arrivalTime: 2, burstTime: 1, priority: 1 }
    ];
    
    const result = schedulePriority(processes);
    
    // With same priority, should execute in arrival order
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(2);
    expect(result.ganttChart[2]!.processId).toBe(3);
  });

  it('should handle single process', () => {
    const processes: PriorityProcess[] = [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 1 }
    ];
    
    const result = schedulePriority(processes);
    
    expect(result.processes).toHaveLength(1);
    expect(result.processes[0]!.completionTime).toBe(5);
    expect(result.processes[0]!.waitingTime).toBe(0);
    expect(result.processes[0]!.turnaroundTime).toBe(5);
  });

  it('should handle complex priority scenario', () => {
    const processes: PriorityProcess[] = [
      { id: 1, arrivalTime: 0, burstTime: 8, priority: 3 },
      { id: 2, arrivalTime: 1, burstTime: 2, priority: 1 },
      { id: 3, arrivalTime: 2, burstTime: 4, priority: 2 },
      { id: 4, arrivalTime: 3, burstTime: 1, priority: 1 }
    ];
    
    const result = schedulePriority(processes);
    
    // Non-preemptive: Process 1 starts first, then others by priority
    // Expected order: 1 (starts first), 2 (priority 1), 4 (priority 1), 3 (priority 2)
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(2);
    expect(result.ganttChart[2]!.processId).toBe(4);
    expect(result.ganttChart[3]!.processId).toBe(3);
  });

  it('should throw error for invalid input', () => {
    expect(() => schedulePriority([])).toThrow('At least one process is required');
    expect(() => schedulePriority(null as any)).toThrow('Processes must be an array');
  });

  it('should throw error for invalid process data', () => {
    const invalidProcesses = [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 1 },
      { id: 2, arrivalTime: 1, burstTime: 3 } // missing priority
    ];
    
    expect(() => schedulePriority(invalidProcesses as any)).toThrow('must have a valid priority');
  });

  it('should throw error for duplicate process IDs', () => {
    const processes: PriorityProcess[] = [
      { id: 1, arrivalTime: 0, burstTime: 5, priority: 1 },
      { id: 1, arrivalTime: 1, burstTime: 3, priority: 2 }
    ];
    
    expect(() => schedulePriority(processes)).toThrow('Process IDs must be unique');
  });
});
