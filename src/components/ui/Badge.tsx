import React from 'react';
import PropTypes from 'prop-types';

interface BadgeProps {
  text: string;
  variant?: 'info' | 'warning' | 'error';
}

const Badge: React.FC<BadgeProps> = ({ text, variant = 'info' }) => {
  return <span className={`badge badge--${variant}`}>{text}</span>;
};

Badge.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['info', 'warning', 'error']),
};

export default Badge;
