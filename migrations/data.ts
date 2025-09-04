import { config as dotenvConfig } from 'dotenv';
import { DataSource, DataSourceOptions } from 'typeorm';


dotenvConfig({ path: '.env' });

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: '127.0.0.1',
  port: 5437,
  username: 'social-network',
  password: 'network',
  database: 'social-network',
  entities: [User, Token],
  migrations: [
    './migrations/migration/*.js',
    `${__dirname}/migrations/migration/*.js`,
  ],
  synchronize: false,
  logging: true,
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
