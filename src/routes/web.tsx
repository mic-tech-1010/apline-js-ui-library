import  { Elysia } from 'elysia';
import { Html } from '@elysia/html';
import { HomePage } from '../features/home/home-page';

export const pages = new Elysia()
.get("/", () => <HomePage />);