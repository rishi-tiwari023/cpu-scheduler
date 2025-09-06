import {
  calculateTurnaroundTime,
  calculateWaitingTime,
  calculateAverageWaitingTime,
  calculateAverageTurnaroundTime,
  calculateProcessMetrics,
  calculateAverages,
  createGanttChart,
  sortByArrivalTime,
  sortByBurstTime,
  sortByPriority,
  findNextProcess,
  validateProcesses
} from '../../src/utils/calculations';
import { Process, ProcessResult } from '../../src/types';

describe('Calculation Utilities', () => {
  describe('calculateTurnaroundTime', () => {
    it('should calculate turnaround time correctly', () => {
      expect(calculateTurnaroundTime(10, 5)).toBe(5);
      expect(calculateTurnaroundTime(15, 0)).toBe(15);
      expect(calculateTurnaroundTime(8, 8)).toBe(0);
    });
  });

  describe('calculateWaitingTime', () => {
    it('should calculate waiting time correctly', () => {
      expect(calculateWaitingTime(10, 5)).toBe(5);
      expect(calculateWaitingTime(15, 10)).toBe(5);
      expect(calculateWaitingTime(8, 8)).toBe(0);
    });
  });

  describe('calculateAverageWaitingTime', () => {
    it('should calculate average waiting time correctly', () => {
      const processes: ProcessResult[] = [
        { id: 1, arrivalTime: 0, burstTime: 5, completionTime: 5, turnaroundTime: 5, waitingTime: 0 },
        { id: 2, arrivalTime: 1, burstTime: 3, completionTime: 8, turnaroundTime: 7, waitingTime: 4 },
        { id: 3, arrivalTime: 2, burstTime: 2, completionTime: 10, turnaroundTime: 8, waitingTime: 6 }
      ];
      
      expect(calculateAverageWaitingTime(processes)).toBe(10/3);
    });

    it('should return 0 for empty array', () => {
      expect(calculateAverageWaitingTime([])).toBe(0);
    });
  });

  describe('calculateAverageTurnaroundTime', () => {
    it('should calculate average turnaround time correctly', () => {
      const processes: ProcessResult[] = [
        { id: 1, arrivalTime: 0, burstTime: 5, completionTime: 5, turnaroundTime: 5, waitingTime: 0 },
        { id: 2, arrivalTime: 1, burstTime: 3, completionTime: 8, turnaroundTime: 7, waitingTime: 4 },
        { id: 3, arrivalTime: 2, burstTime: 2, completionTime: 10, turnaroundTime: 8, waitingTime: 6 }
      ];
      
      expect(calculateAverageTurnaroundTime(processes)).toBe(20/3);
    });

    it('should return 0 for empty array', () => {
      expect(calculateAverageTurnaroundTime([])).toBe(0);
    });
  });

  describe('calculateProcessMetrics', () => {
    it('should calculate all metrics for a process', () => {
      const process = { id: 1, arrivalTime: 0, burstTime: 5, completionTime: 10 };
      const result = calculateProcessMetrics(process);
      
      expect(result).toEqual({
        id: 1,
        arrivalTime: 0,
        burstTime: 5,
        completionTime: 10,
        turnaroundTime: 10,
        waitingTime: 5
      });
    });
  });

  describe('calculateAverages', () => {
    it('should calculate both averages correctly', () => {
      const processes: ProcessResult[] = [
        { id: 1, arrivalTime: 0, burstTime: 5, completionTime: 5, turnaroundTime: 5, waitingTime: 0 },
        { id: 2, arrivalTime: 1, burstTime: 3, completionTime: 8, turnaroundTime: 7, waitingTime: 4 }
      ];
      
      const averages = calculateAverages(processes);
      expect(averages.averageWaitingTime).toBe(2);
      expect(averages.averageTurnaroundTime).toBe(6);
    });
  });

  describe('createGanttChart', () => {
    it('should create Gantt chart entries correctly', () => {
      const ganttData = [
        { processId: 1, startTime: 0, endTime: 5 },
        { processId: 2, startTime: 5, endTime: 8 }
      ];
      
      const ganttChart = createGanttChart(ganttData);
      expect(ganttChart).toEqual([
        { processId: 1, startTime: 0, endTime: 5 },
        { processId: 2, startTime: 5, endTime: 8 }
      ]);
    });
  });

  describe('sortByArrivalTime', () => {
    it('should sort processes by arrival time', () => {
      const processes: Process[] = [
        { id: 1, arrivalTime: 5, burstTime: 3 },
        { id: 2, arrivalTime: 1, burstTime: 2 },
        { id: 3, arrivalTime: 3, burstTime: 4 }
      ];
      
      const sorted = sortByArrivalTime(processes);
      expect(sorted[0]!.id).toBe(2);
      expect(sorted[1]!.id).toBe(3);
      expect(sorted[2]!.id).toBe(1);
    });
  });

  describe('sortByBurstTime', () => {
    it('should sort processes by burst time', () => {
      const processes: Process[] = [
        { id: 1, arrivalTime: 0, burstTime: 5 },
        { id: 2, arrivalTime: 0, burstTime: 2 },
        { id: 3, arrivalTime: 0, burstTime: 3 }
      ];
      
      const sorted = sortByBurstTime(processes);
      expect(sorted[0]!.id).toBe(2);
      expect(sorted[1]!.id).toBe(3);
      expect(sorted[2]!.id).toBe(1);
    });
  });

  describe('sortByPriority', () => {
    it('should sort processes by priority (lower number = higher priority)', () => {
      const processes = [
        { id: 1, arrivalTime: 0, burstTime: 5, priority: 3 },
        { id: 2, arrivalTime: 0, burstTime: 2, priority: 1 },
        { id: 3, arrivalTime: 0, burstTime: 3, priority: 2 }
      ];
      
      const sorted = sortByPriority(processes);
      expect(sorted[0]!.id).toBe(2);
      expect(sorted[1]!.id).toBe(3);
      expect(sorted[2]!.id).toBe(1);
    });
  });

  describe('findNextProcess', () => {
    it('should find next process correctly', () => {
      const processes: Process[] = [
        { id: 1, arrivalTime: 0, burstTime: 5 },
        { id: 2, arrivalTime: 3, burstTime: 3 },
        { id: 3, arrivalTime: 5, burstTime: 2 }
      ];
      
      expect(findNextProcess(processes, 0)).toEqual({ id: 1, arrivalTime: 0, burstTime: 5 });
      expect(findNextProcess(processes, 4)).toEqual({ id: 1, arrivalTime: 0, burstTime: 5 }); // Still process 1 as it's first available
      expect(findNextProcess(processes, 6)).toEqual({ id: 1, arrivalTime: 0, burstTime: 5 }); // Still process 1 as it's first available
      expect(findNextProcess(processes, 2)).toEqual({ id: 1, arrivalTime: 0, burstTime: 5 }); // Process 1 is available
    });

    it('should return null when no processes are available', () => {
      const processes: Process[] = [
        { id: 1, arrivalTime: 5, burstTime: 3 },
        { id: 2, arrivalTime: 10, burstTime: 2 }
      ];
      
      expect(findNextProcess(processes, 0)).toBeNull();
      expect(findNextProcess(processes, 3)).toBeNull();
    });
  });

  describe('validateProcesses', () => {
    it('should validate correct process data', () => {
      const processes: Process[] = [
        { id: 1, arrivalTime: 0, burstTime: 5 },
        { id: 2, arrivalTime: 1, burstTime: 3 }
      ];
      
      expect(() => validateProcesses(processes)).not.toThrow();
    });

    it('should throw error for empty array', () => {
      expect(() => validateProcesses([])).toThrow('At least one process is required');
    });

    it('should throw error for non-array input', () => {
      expect(() => validateProcesses(null as any)).toThrow('Processes must be an array');
    });

    it('should throw error for invalid process data', () => {
      const invalidProcesses = [
        { id: -1, arrivalTime: 0, burstTime: 5 },
        { id: 2, arrivalTime: -1, burstTime: 3 },
        { id: 3, arrivalTime: 2, burstTime: 0 }
      ];
      
      expect(() => validateProcesses(invalidProcesses as any)).toThrow();
    });

    it('should throw error for duplicate process IDs', () => {
      const processes: Process[] = [
        { id: 1, arrivalTime: 0, burstTime: 5 },
        { id: 1, arrivalTime: 1, burstTime: 3 }
      ];
      
      expect(() => validateProcesses(processes)).toThrow('Process IDs must be unique');
    });
  });
});
