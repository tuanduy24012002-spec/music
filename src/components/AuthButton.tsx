import { TouchableOpacity, Text } from 'react-native';
import React from 'react';

type AuthButtonProps = {
  title: string;
  variant: 'primary' | 'outline' | 'social';
};

const AuthButton = ({ title, variant }: AuthButtonProps) => {
  let buttonClasses = 'py-3 rounded-full items-center mb-4';
  let textClasses = 'font-semibold text-base';

  switch (variant) {
    case 'primary':
      buttonClasses += ' bg-green-400';
      textClasses += ' text-gray-900';
      break;
    case 'outline':
      buttonClasses += ' bg-transparent border border-gray-600';
      textClasses += ' text-gray-300';
      break;
    case 'social':
      buttonClasses += ' bg-transparent border border-gray-600';
      textClasses += ' text-gray-300';
      break;
  }

  return (
    <TouchableOpacity className={buttonClasses}>
      <Text className={textClasses}>{title}</Text>
    </TouchableOpacity>
  );
};

export default AuthButton;
