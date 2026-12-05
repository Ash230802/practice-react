import type { ReactNode } from 'react'

type HeaderProps = {
    img : { 
        src: string,
        alt: string
    }
    children: ReactNode
}
export default function Header({img, children}: HeaderProps) {
    return (
        <header className="header">
            <img
                {...img}
            />
            {children}
        </header>
    )
}