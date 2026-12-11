import type { ReactNode } from "react";
import "./Card.css";

interface CardProps {
  children: ReactNode;
}

const Card = ({ children }: CardProps) => {
  return <article className="card-container d-flex flex-row justify-content-between align-items-center">{children}</article>;
};

export default Card;
