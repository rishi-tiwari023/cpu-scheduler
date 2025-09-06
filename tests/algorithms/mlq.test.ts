import { scheduleMLQ } from '../../src/algorithms/mlq';
import { Process, QueueConfig } from '../../src/types';

describe('MLQ Algorithm', () => {
  const defaultQueues: QueueConfig[] = [
    { priority: 1, quantum: 2, algorithm: 'rr' },
    { priority: 2, quantum: 4, algorithm: 'fcfs' }
  ];

  it('should schedule processes using queue configurations', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const result = scheduleMLQ(processes, defaultQueues);
    
    expect(result.processes).toHaveLength(3);
    expect(result.ganttChart.length).toBeGreaterThan(0);
    expect(result.averages.averageWaitingTime).toBeGreaterThanOrEqual(0);
    expect(result.averages.averageTurnaroundTime).toBeGreaterThanOrEqual(0);
  });

  it('should handle single process', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const result = scheduleMLQ(processes, defaultQueues);
    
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
    
    const result = scheduleMLQ(processes, defaultQueues);
    
    expect(result.processes).toHaveLength(3);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should handle FCFS queue', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 3 },
      { id: 2, arrivalTime: 1, burstTime: 2 },
      { id: 3, arrivalTime: 2, burstTime: 1 }
    ];
    
    const fcfsQueues: QueueConfig[] = [
      { priority: 1, quantum: 2, algorithm: 'fcfs' }
    ];
    
    const result = scheduleMLQ(processes, fcfsQueues);
    
    // Should execute in arrival order
    expect(result.ganttChart[0]!.processId).toBe(1);
    expect(result.ganttChart[1]!.processId).toBe(2);
    expect(result.ganttChart[2]!.processId).toBe(3);
  });

  it('should handle SJF queue', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 3 },
      { id: 2, arrivalTime: 0, burstTime: 1 },
      { id: 3, arrivalTime: 0, burstTime: 2 }
    ];
    
    const sjfQueues: QueueConfig[] = [
      { priority: 1, quantum: 2, algorithm: 'sjf' }
    ];
    
    const result = scheduleMLQ(processes, sjfQueues);
    
    // Should execute in burst time order: 2, 3, 1
    expect(result.ganttChart[0]!.processId).toBe(2);
    expect(result.ganttChart[1]!.processId).toBe(3);
    expect(result.ganttChart[2]!.processId).toBe(1);
  });

  it('should handle Round Robin queue', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 0, burstTime: 3 }
    ];
    
    const rrQueues: QueueConfig[] = [
      { priority: 1, quantum: 2, algorithm: 'rr' }
    ];
    
    const result = scheduleMLQ(processes, rrQueues);
    
    expect(result.processes).toHaveLength(2);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should handle multiple queues with different priorities', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 4 },
      { id: 2, arrivalTime: 1, burstTime: 2 },
      { id: 3, arrivalTime: 2, burstTime: 3 }
    ];
    
    const multiQueues: QueueConfig[] = [
      { priority: 1, quantum: 2, algorithm: 'rr' },
      { priority: 2, quantum: 4, algorithm: 'fcfs' },
      { priority: 3, quantum: 1, algorithm: 'sjf' }
    ];
    
    const result = scheduleMLQ(processes, multiQueues);
    
    expect(result.processes).toHaveLength(3);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should throw error for invalid processes', () => {
    expect(() => scheduleMLQ([], defaultQueues)).toThrow('At least one process is required');
    expect(() => scheduleMLQ(null as any, defaultQueues)).toThrow('Processes must be an array');
  });

  it('should throw error for invalid queue configurations', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    expect(() => scheduleMLQ(processes, [])).toThrow('At least one queue configuration is required');
    expect(() => scheduleMLQ(processes, null as any)).toThrow('At least one queue configuration is required');
  });

  it('should throw error for invalid queue properties', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const invalidQueues = [
      { priority: 'invalid', quantum: 2, algorithm: 'rr' }
    ];
    
    expect(() => scheduleMLQ(processes, invalidQueues as any)).toThrow('must have a valid priority');
  });

  it('should throw error for invalid quantum', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const invalidQueues = [
      { priority: 1, quantum: 0, algorithm: 'rr' as const }
    ];
    
    expect(() => scheduleMLQ(processes, invalidQueues)).toThrow('must have a valid quantum');
  });

  it('should throw error for invalid algorithm', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const invalidQueues = [
      { priority: 1, quantum: 2, algorithm: 'invalid' }
    ];
    
    expect(() => scheduleMLQ(processes, invalidQueues as any)).toThrow('must have a valid algorithm');
  });
});
