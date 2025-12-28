import { Logger } from '../common/logger.js';

const logger = new Logger('processAsyncSearch');

export const processAsyncSearch = (searchParam: string) => {
  logger.info(searchParam);
};
