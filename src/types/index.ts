/**
 * Base process interface for most scheduling algorithms
 */
export interface Process {
  id: number;
  arrivalTime: number;
  burstTime: number;
}

/**
 * Process with priority for Priority Scheduling algorithm
 */
export interface PriorityProcess extends Process {
  priority: number;
}

/**
 * Result of a process after scheduling
 */
export interface ProcessResult extends Process {
  completionTime: number;
  turnaroundTime: number;
  waitingTime: number;
}

/**
 * Result of a priority process after scheduling
 */
export interface PriorityProcessResult extends PriorityProcess {
  completionTime: number;
  turnaroundTime: number;
  waitingTime: number;
}

/**
 * Gantt chart entry showing process execution timeline
 */
export interface GanttEntry {
  processId: number;
  startTime: number;
  endTime: number;
}

/**
 * Averages calculated from scheduling results
 */
export interface Averages {
  averageWaitingTime: number;
  averageTurnaroundTime: number;
}

/**
 * Complete scheduling result containing all processes, averages, and Gantt chart
 */
export interface SchedulingResult {
  processes: ProcessResult[];
  averages: Averages;
  ganttChart: GanttEntry[];
}

/**
 * Queue configuration for Multi-Level Queue (MLQ) and Multi-Level Feedback Queue (MLFQ)
 */
export interface QueueConfig {
  priority: number;
  quantum: number;
  algorithm: 'fcfs' | 'sjf' | 'rr';
}

/**
 * Internal process state used during scheduling simulation
 */
export interface ProcessState {
  id: number;
  arrivalTime: number;
  burstTime: number;
  remainingTime: number;
  priority?: number;
  completionTime?: number;
  waitingTime?: number;
  turnaroundTime?: number;
  startTime?: number;
  endTime?: number;
}
