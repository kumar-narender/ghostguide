import { describe, it, expect } from 'vitest';
import { create_element } from '../../src/utils/dom';

describe('create_element', () => {
  it('should create element with tag', () => {
    const el = create_element('div');
    expect(el.tagName).toBe('DIV');
  });

  it('should set attributes', () => {
    const el = create_element('button', { class: 'test', id: 'btn' });
    expect(el.className).toBe('test');
    expect(el.id).toBe('btn');
  });

  it('should append text children', () => {
    const el = create_element('p', {}, ['Hello']);
    expect(el.textContent).toBe('Hello');
  });

  it('should append element children', () => {
    const child = create_element('span');
    const el = create_element('div', {}, [child]);
    expect(el.children[0]).toBe(child);
  });
});
