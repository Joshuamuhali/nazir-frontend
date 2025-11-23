type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  data?: unknown;
  transactionId?: string;
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const LOG_LEVEL: LogLevel = process.env.NODE_ENV === 'production' ? 'warn' : 'debug';

class Logger {
  private static instance: Logger;
  private logs: LogEntry[] = [];
  private maxLogs = 100; // Keep last 100 logs in memory

  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  private shouldLog(level: LogLevel): boolean {
    return LOG_LEVELS[level] >= LOG_LEVELS[LOG_LEVEL];
  }

  private addLog(level: LogLevel, message: string, data?: unknown, transactionId?: string): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      data,
      transactionId,
    };

    this.logs.push(entry);
    
    // Keep only the most recent logs
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // Log to console based on environment
    if (process.env.NODE_ENV !== 'test') {
      const logFn = console[level] || console.log;
      const logMessage = `[${entry.timestamp}] [${level.toUpperCase()}] ${transactionId ? `[${transactionId}] ` : ''}${message}`;
      
      if (data) {
        logFn(logMessage, data);
      } else {
        logFn(logMessage);
      }
    }
  }

  debug(message: string, data?: unknown, transactionId?: string): void {
    if (this.shouldLog('debug')) {
      this.addLog('debug', message, data, transactionId);
    }
  }

  info(message: string, data?: unknown, transactionId?: string): void {
    if (this.shouldLog('info')) {
      this.addLog('info', message, data, transactionId);
    }
  }

  warn(message: string, data?: unknown, transactionId?: string): void {
    if (this.shouldLog('warn')) {
      this.addLog('warn', message, data, transactionId);
    }
  }

  error(message: string, error?: unknown, transactionId?: string): void {
    if (this.shouldLog('error')) {
      const errorData = error instanceof Error 
        ? { message: error.message, stack: error.stack } 
        : error;
      this.addLog('error', message, errorData, transactionId);
    }
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
  }
}

export const logger = Logger.getInstance();
