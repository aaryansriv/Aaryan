'use client';

import { forwardRef } from 'react';

function ArrowRightIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export const FlowButton = forwardRef(function FlowButton(
  {
    text = 'Modern Button',
    href,
    target,
    rel,
    onClick,
    size = 'md',
    variant = 'default',
    className = '',
    type = 'button',
    ...rest
  },
  ref
) {
  const classes = `flow-btn flow-btn--${size} flow-btn--${variant} ${className}`.trim();

  const inner = (
    <>
      <ArrowRightIcon className="flow-btn-arr flow-btn-arr-in" />
      <span className="flow-btn-text">{text}</span>
      <span className="flow-btn-circle" aria-hidden="true" />
      <ArrowRightIcon className="flow-btn-arr flow-btn-arr-out" />
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={classes}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      className={classes}
      {...rest}
    >
      {inner}
    </button>
  );
});

export default FlowButton;
