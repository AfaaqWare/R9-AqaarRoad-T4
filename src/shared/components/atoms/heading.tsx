interface HeadingProps {
    children: React.ReactNode;
    className?: string;
}

import React from 'react'

export default function Heading({ children, className }: HeadingProps) {
 return(
   <h2 className= {className}>
    {children}

   </h2>
 )
}
