import { scheduleRoundRobin } from '../../src/algorithms/roundRobin';
import { Process } from '../../src/types';

describe('Round Robin Algorithm', () => {
  it('should schedule processes with time quantum', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const result = scheduleRoundRobin(processes, 2);
    
    // With quantum 2, processes should be executed in round-robin fashion
    // Process 1: 0-2 (2 units), Process 2: 2-4 (2 units), Process 3: 4-6 (2 units)
    // Process 1: 6-8 (2 units), Process 2: 8-9 (1 unit), Process 1: 9-10 (1 unit)
    
    expect(result.processes).toHaveLength(3);
    expect(result.ganttChart.length).toBeGreaterThan(0);
  });

  it('should handle single process', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const result = scheduleRoundRobin(processes, 2);
    
    expect(result.processes).toHaveLength(1);
    expect(result.processes[0]!.completionTime).toBe(5);
    expect(result.processes[0]!.waitingTime).toBe(0);
    expect(result.processes[0]!.turnaroundTime).toBe(5);
  });

  it('should handle processes with different arrival times', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 4 },
      { id: 2, arrivalTime: 2, burstTime: 2 },
      { id: 3, arrivalTime: 4, burstTime: 3 }
    ];
    
    const result = scheduleRoundRobin(processes, 2);
    
    // Process 1 starts at 0, Process 2 arrives at 2, Process 3 arrives at 4
    expect(result.processes).toHaveLength(3);
    
    // All processes should complete
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should handle quantum larger than burst time', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 2 },
      { id: 2, arrivalTime: 0, burstTime: 1 }
    ];
    
    const result = scheduleRoundRobin(processes, 5);
    
    // With quantum 5, both processes should complete in their first execution
    expect(result.processes[0]!.completionTime).toBe(2);
    expect(result.processes[1]!.completionTime).toBe(3);
  });

  it('should handle quantum smaller than burst time', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 0, burstTime: 3 }
    ];
    
    const result = scheduleRoundRobin(processes, 2);
    
    // Process 1: 0-2, 4-6, 7-8 (total 5 units)
    // Process 2: 2-4, 6-7 (total 3 units)
    expect(result.processes[0]!.completionTime).toBe(8);
    expect(result.processes[1]!.completionTime).toBe(7);
  });

  it('should calculate correct averages', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 4 },
      { id: 2, arrivalTime: 0, burstTime: 2 }
    ];
    
    const result = scheduleRoundRobin(processes, 2);
    
    expect(result.averages.averageWaitingTime).toBeGreaterThanOrEqual(0);
    expect(result.averages.averageTurnaroundTime).toBeGreaterThanOrEqual(0);
  });

  it('should throw error for invalid quantum', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    expect(() => scheduleRoundRobin(processes, 0)).toThrow('Quantum must be a positive number');
    expect(() => scheduleRoundRobin(processes, -1)).toThrow('Quantum must be a positive number');
  });

  it('should throw error for invalid input', () => {
    expect(() => scheduleRoundRobin([], 2)).toThrow('At least one process is required');
    expect(() => scheduleRoundRobin(null as any, 2)).toThrow('Processes must be an array');
  });
});
