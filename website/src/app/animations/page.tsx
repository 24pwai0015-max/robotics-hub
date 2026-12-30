import type { Metadata } from 'next';
import EngineeringAnimations from '@/components/engineering_animations';
import { source } from '@/data/content';

export const metadata: Metadata = {
  title: 'Visual lab',
  description: 'Interactive engineering animations for current, motor PWM and bounded robot decisions.',
};

export default function VisualLab() {
  return (
    <>
      <header className="page-head">
        <h1>Visual lab</h1>
        <p className="lede">See electrical and control concepts in motion, change the inputs, and observe the model. All experiments run in the browser without hardware.</p>
        <div className="visual-jumps"><a href="#current">Current path</a><a href="#pwm">Motor PWM</a><a href="#decision">Robot decisions</a><a href={source('docs/animations/README.md')}>SVG diagrams on GitHub</a></div>
      </header>
      <EngineeringAnimations/>
    </>
  );
}
