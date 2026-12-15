import type { ReactNode } from "react";
import "./Card.css";

interface CardProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const Card = ({ children, onClick, className = "" }: CardProps) => {
  return (
    <article
      className={`card-container d-flex flex-row align-items-center ${className}`}
      onClick={onClick}
    >
      {children}
    </article>
  );
};

export default Card;
