interface ParagraphProps {
    children: React.ReactNode;
    className?: string;
}

import React from 'react'

export default function Paragraph({ children, className }: ParagraphProps) {
 return(
   <p className={className}>
    {children}

   </p>
 )
}
