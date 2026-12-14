import type { ReactNode } from "react";
import "./Card.css";

interface CardProps {
  children: ReactNode;
  onClick?: () => void;
}

const Card = ({ children, onClick }: CardProps) => {
  return (
    <article
      className="card-container d-flex flex-row justify-content-between align-items-center"
      onClick={onClick}
    >
      {children}
    </article>
  );
};

export default Card;
