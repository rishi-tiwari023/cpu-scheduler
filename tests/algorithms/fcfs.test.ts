import { scheduleFCFS } from '../../src/algorithms/fcfs';
import { Process } from '../../src/types';

describe('FCFS Algorithm', () => {
  it('should schedule processes in arrival order', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const result = scheduleFCFS(processes);
    
    // Check process order in Gantt chart
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(2);
    expect(result.ganttChart[2]!.processId).toBe(3);
    
    // Check completion times
    expect(result.processes.find(p => p.id === 1)?.completionTime).toBe(5);
    expect(result.processes.find(p => p.id === 2)?.completionTime).toBe(8);
    expect(result.processes.find(p => p.id === 3)?.completionTime).toBe(10);
  });

  it('should handle processes with different arrival times', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 2, burstTime: 3 },
      { id: 2, arrivalTime: 0, burstTime: 2 },
      { id: 3, arrivalTime: 1, burstTime: 4 }
    ];
    
    const result = scheduleFCFS(processes);
    
    // Should execute in arrival order: 2, 3, 1
    expect(result.ganttChart[0]!.processId).toBe(2);
    expect(result.ganttChart[1]!.processId).toBe(3);
    expect(result.ganttChart[2]!.processId).toBe(1);
  });

  it('should calculate correct waiting times', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const result = scheduleFCFS(processes);
    
    // Process 1: arrives at 0, starts at 0, waits 0
    expect(result.processes.find(p => p.id === 1)?.waitingTime).toBe(0);
    
    // Process 2: arrives at 1, starts at 5, waits 4
    expect(result.processes.find(p => p.id === 2)?.waitingTime).toBe(4);
    
    // Process 3: arrives at 2, starts at 8, waits 6
    expect(result.processes.find(p => p.id === 3)?.waitingTime).toBe(6);
  });

  it('should calculate correct turnaround times', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const result = scheduleFCFS(processes);
    
    // Process 1: completes at 5, turnaround = 5 - 0 = 5
    expect(result.processes.find(p => p.id === 1)?.turnaroundTime).toBe(5);
    
    // Process 2: completes at 8, turnaround = 8 - 1 = 7
    expect(result.processes.find(p => p.id === 2)?.turnaroundTime).toBe(7);
    
    // Process 3: completes at 10, turnaround = 10 - 2 = 8
    expect(result.processes.find(p => p.id === 3)?.turnaroundTime).toBe(8);
  });

  it('should calculate correct averages', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const result = scheduleFCFS(processes);
    
    // Average waiting time: (0 + 4 + 6) / 3 = 10/3
    expect(result.averages.averageWaitingTime).toBeCloseTo(10/3, 2);
    
    // Average turnaround time: (5 + 7 + 8) / 3 = 20/3
    expect(result.averages.averageTurnaroundTime).toBeCloseTo(20/3, 2);
  });

  it('should handle single process', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const result = scheduleFCFS(processes);
    
    expect(result.processes).toHaveLength(1);
    expect(result.processes[0]!.completionTime).toBe(5);
    expect(result.processes[0]!.waitingTime).toBe(0);
    expect(result.processes[0]!.turnaroundTime).toBe(5);
    expect(result.averages.averageWaitingTime).toBe(0);
    expect(result.averages.averageTurnaroundTime).toBe(5);
  });

  it('should handle processes with same arrival time', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 3 },
      { id: 2, arrivalTime: 0, burstTime: 2 },
      { id: 3, arrivalTime: 0, burstTime: 1 }
    ];
    
    const result = scheduleFCFS(processes);
    
    // Should execute in order of input (FCFS)
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(2);
    expect(result.ganttChart[2]!.processId).toBe(3);
  });

  it('should throw error for invalid input', () => {
    expect(() => scheduleFCFS([])).toThrow('At least one process is required');
    expect(() => scheduleFCFS(null as any)).toThrow('Processes must be an array');
  });
});
