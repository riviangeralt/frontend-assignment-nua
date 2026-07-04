import type { CSSProperties } from "react";
import styles from "./Skeleton.module.scss";

interface SkeletonProps {
  className?: string;
  style?: CSSProperties;
}

const Skeleton = ({ className, style }: SkeletonProps) => {
  return <div className={`${styles.skeleton} ${className ?? ""}`} style={style} />;
};

export default Skeleton;
