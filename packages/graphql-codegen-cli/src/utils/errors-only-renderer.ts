import {
  ListrTaskEventType,
  type ListrRenderer,
  type ListrRendererFactory,
  type ListrTaskObject,
} from 'listr2';
import logSymbols from 'log-symbols';
import { getLogger } from './logger.js';

type Task = ListrTaskObject<any, ListrRendererFactory, ListrRendererFactory>;

/**
 * Listr renderer used for `errorsOnly`: stays quiet about progress, and only prints failed tasks.
 */
export class ErrorsOnlyRenderer implements ListrRenderer {
  /** The output is append-only, so there is no need to fall back to another renderer without a TTY */
  static nonTTY = true;
  static rendererOptions: Record<string, never>;
  static rendererTaskOptions: Record<string, never>;

  constructor(private tasks: Task[]) {}

  render(): void {
    this.printErrors(this.tasks);
  }

  end(): void {}

  private printErrors(tasks: Task[], parentTitles: string[] = []): void {
    for (const task of tasks) {
      // Different outputs run the same steps, so the parent titles tell which output has failed
      const titles = [...parentTitles, task.title!];

      task.on(ListrTaskEventType.SUBTASK, subtasks => this.printErrors(subtasks, titles));
      task.on(ListrTaskEventType.MESSAGE, ({ error }) => {
        if (error !== undefined) {
          getLogger().error(`${logSymbols.error} ${titles.join(' > ')}\n${error}`);
        }
      });
    }
  }
}
