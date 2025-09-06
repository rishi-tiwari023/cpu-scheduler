import { scheduleMLFQ } from '../../src/algorithms/mlfq';
import { Process, QueueConfig } from '../../src/types';

describe('MLFQ Algorithm', () => {
  const defaultQueues: QueueConfig[] = [
    { priority: 1, quantum: 2, algorithm: 'rr' },
    { priority: 2, quantum: 4, algorithm: 'rr' },
    { priority: 3, quantum: 8, algorithm: 'fcfs' }
  ];

  it('should schedule processes using feedback queue system', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const result = scheduleMLFQ(processes, defaultQueues);
    
    expect(result.processes).toHaveLength(3);
    expect(result.ganttChart.length).toBeGreaterThan(0);
    expect(result.averages.averageWaitingTime).toBeGreaterThanOrEqual(0);
    expect(result.averages.averageTurnaroundTime).toBeGreaterThanOrEqual(0);
  });

  it('should handle single process', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const result = scheduleMLFQ(processes, defaultQueues);
    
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
    
    const result = scheduleMLFQ(processes, defaultQueues);
    
    expect(result.processes).toHaveLength(3);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should handle Round Robin queues with different quantums', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 8 },
      { id: 2, arrivalTime: 0, burstTime: 6 }
    ];
    
    const rrQueues: QueueConfig[] = [
      { priority: 1, quantum: 2, algorithm: 'rr' },
      { priority: 2, quantum: 4, algorithm: 'rr' }
    ];
    
    const result = scheduleMLFQ(processes, rrQueues);
    
    expect(result.processes).toHaveLength(2);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should handle mixed queue algorithms', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 },
      { id: 3, arrivalTime: 2, burstTime: 2 }
    ];
    
    const mixedQueues: QueueConfig[] = [
      { priority: 1, quantum: 2, algorithm: 'rr' },
      { priority: 2, quantum: 4, algorithm: 'fcfs' },
      { priority: 3, quantum: 1, algorithm: 'sjf' }
    ];
    
    const result = scheduleMLFQ(processes, mixedQueues);
    
    expect(result.processes).toHaveLength(3);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should handle processes that move between queues', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 10 },
      { id: 2, arrivalTime: 1, burstTime: 5 }
    ];
    
    const queues: QueueConfig[] = [
      { priority: 1, quantum: 2, algorithm: 'rr' },
      { priority: 2, quantum: 4, algorithm: 'rr' }
    ];
    
    const result = scheduleMLFQ(processes, queues);
    
    // Process 1 should start in queue 0, may move to queue 1
    // Process 2 should start in queue 0, may move to queue 1
    expect(result.processes).toHaveLength(2);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should handle single queue configuration', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 },
      { id: 2, arrivalTime: 1, burstTime: 3 }
    ];
    
    const singleQueue: QueueConfig[] = [
      { priority: 1, quantum: 2, algorithm: 'rr' }
    ];
    
    const result = scheduleMLFQ(processes, singleQueue);
    
    expect(result.processes).toHaveLength(2);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should handle processes with same arrival time', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 4 },
      { id: 2, arrivalTime: 0, burstTime: 3 },
      { id: 3, arrivalTime: 0, burstTime: 2 }
    ];
    
    const result = scheduleMLFQ(processes, defaultQueues);
    
    expect(result.processes).toHaveLength(3);
    expect(result.processes.every(p => p.completionTime > 0)).toBe(true);
  });

  it('should throw error for invalid processes', () => {
    expect(() => scheduleMLFQ([], defaultQueues)).toThrow('At least one process is required');
    expect(() => scheduleMLFQ(null as any, defaultQueues)).toThrow('Processes must be an array');
  });

  it('should throw error for invalid queue configurations', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    expect(() => scheduleMLFQ(processes, [])).toThrow('At least one queue configuration is required');
    expect(() => scheduleMLFQ(processes, null as any)).toThrow('At least one queue configuration is required');
  });

  it('should throw error for invalid queue properties', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const invalidQueues = [
      { priority: 'invalid', quantum: 2, algorithm: 'rr' }
    ];
    
    expect(() => scheduleMLFQ(processes, invalidQueues as any)).toThrow('must have a valid priority');
  });

  it('should throw error for invalid quantum', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const invalidQueues = [
      { priority: 1, quantum: 0, algorithm: 'rr' as const }
    ];
    
    expect(() => scheduleMLFQ(processes, invalidQueues)).toThrow('must have a valid quantum');
  });

  it('should throw error for invalid algorithm', () => {
    const processes: Process[] = [
      { id: 1, arrivalTime: 0, burstTime: 5 }
    ];
    
    const invalidQueues = [
      { priority: 1, quantum: 2, algorithm: 'invalid' }
    ];
    
    expect(() => scheduleMLFQ(processes, invalidQueues as any)).toThrow('must have a valid algorithm');
  });
});
