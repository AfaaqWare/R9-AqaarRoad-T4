interface BtnProps {
    children: React.ReactNode;
    className?: string;
}

import { Button } from '@base-ui/react';
import React from 'react'

export default function Btn({ children, className }: BtnProps) {
 return(
   <Button className={className}>
    {children}
   </Button>
 )
}
