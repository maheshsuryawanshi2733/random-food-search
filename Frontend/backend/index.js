/* eslint-env node */

import process from "process";
import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 3000;
const API_BASE = process.env.API_BASE || 'https://api.spoonacular.com/recipes/complexSearch';
const API_KEY = process.env.RECIPE_API_KEY;
const AUTH_METHOD = (process.env.API_AUTH_METHOD || 'query').toLowerCase(); // 'query'|'header'|'bearer'|'none'
const KEY_NAME = process.env.RECIPE_API_KEY_NAME || 'apiKey'; // query param or header name
const SEARCH_PARAM = process.env.RECIPE_SEARCH_PARAM || 'query';
const PAGE_SIZE_PARAM = process.env.RECIPE_PAGE_SIZE_PARAM || 'number';
const OFFSET_PARAM = process.env.RECIPE_OFFSET_PARAM || 'offset';

app.get('/api/recipes', async (req, res) => {
  try {
    const { q, page = 1, pageSize = 10, ...rest } = req.query;

    const pageNum = Number(page) || 1;
    const pageSizeNum = Number(pageSize) || 10;
    const offset = (pageNum - 1) * pageSizeNum;

    // Build target URL
    const url = new URL(API_BASE);
    if (q) url.searchParams.set(SEARCH_PARAM, q);
    url.searchParams.set(PAGE_SIZE_PARAM, String(pageSizeNum));
    url.searchParams.set(OFFSET_PARAM, String(offset));

    // attach other extra params from frontend
    Object.entries(rest).forEach(([k, v]) => url.searchParams.set(k, v));

    // attach auth
    const headers = {};
    if (AUTH_METHOD !== 'none' && !API_KEY) {
      return res.status(500).json({ error: 'Server misconfigured: missing RECIPE_API_KEY' });
    }
    if (AUTH_METHOD === 'query') {
      url.searchParams.set(KEY_NAME, API_KEY);
    } else if (AUTH_METHOD === 'bearer') {
      headers['Authorization'] = `Bearer ${API_KEY}`;
    } else if (AUTH_METHOD === 'header') {
      headers[KEY_NAME] = API_KEY;
    }

    const upstream = await fetch(url.toString(), { headers });
    const text = await upstream.text();
    const status = upstream.status;

    // Try to parse JSON, else return raw
    try {
      const data = JSON.parse(text);
      return res.status(status).json(data);
    } catch {
      return res.status(status).send(text);
    }
  } catch (err) {
    console.error('Error in /api/recipes', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/health', (req, res) => res.json({ ok: true, time: Date.now() }));

app.listen(PORT, () => {
  console.log(`Backend proxy running at http://localhost:${PORT}`);
  console.log(`Proxying to ${API_BASE} using auth method ${AUTH_METHOD}`);
});