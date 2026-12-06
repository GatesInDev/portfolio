import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { posts } from '../js/posts.js';

const root = new URL('../', import.meta.url);

test('every published PDF has a unique article and a valid local document', async () => {
    const files = (await readdir(new URL('pdfs/', root)))
        .filter(name => name.endsWith('.pdf'))
        .map(name => `pdfs/${name}`)
        .sort();
    assert.deepEqual(posts.map(post => post.pdfUrl).sort(), files);
    assert.equal(new Set(posts.map(post => post.id)).size, posts.length);
    for (const post of posts) {
        assert.match(post.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
        assert.ok(post.title && post.excerpt && post.metadata.abstract);
        assert.ok(post.metadata.author && post.tags.length);
        assert.match(post.date, /^\d{4}-\d{2}-\d{2}$/);
        for (const path of [post.pdfUrl, post.supplementUrl].filter(Boolean)) {
            assert.match(path, /^pdfs\/[a-z0-9_/-]+\.pdf$/);
            const document = await readFile(new URL(path, root));
            assert.equal(document.subarray(0, 5).toString(), '%PDF-');
        }
    }
});

test('articles are available without fetching a remote catalog and newest first', async () => {
    const previousFetch = globalThis.fetch;
    globalThis.fetch = () => { throw new Error('Unexpected catalog request'); };
    try {
        const catalog = await import(`../js/posts.js?offline=${Date.now()}`);
        assert.equal(catalog.posts.length, posts.length);
        const dates = catalog.posts.map(post => post.date);
        assert.deepEqual(dates, [...dates].sort().reverse());
    } finally {
        globalThis.fetch = previousFetch;
    }
});
