"use client";
/* eslint-disable @next/next/no-img-element -- CMS media, same as the rest of the home design (unoptimized) */

import { Icon } from "../shared/icons";
import { vars } from "../shared/text";
import { SmartLink, type Fact } from "./kit";
import "./product-card.css";

/*
 * Product card of the catalogs (/kredity, /vklady, /karty): a wide horizontal card — the rate as the hero number with
 * the title, text and the other figures on the left, the picture in its own column on the right (stacks when narrow;
 * without a picture the text takes the whole card).
 */

export type ProductCardProps = {
  href: string;
  index: number;
  title: string;
  text?: string;
  image?: string;
  stats?: Fact[];
  more?: string;
};

export default function ProductCard({ href, index, title, text, image, stats, more }: ProductCardProps) {
  const [rate, ...rest] = (stats ?? []).filter((s) => s.value);
  return (
    <SmartLink href={href} className="cc cc2" data-rv style={vars({ "--i": index % 2 })}>
      <span className={`cc2__in${image ? "" : " is-solo"}`}>
        {image && (
          <span className="cc2__media">
            <img src={image} alt="" loading="lazy" />
          </span>
        )}
        <span className="cc2__body">
          {rate && (
            <span className="cc2__rate">
              <small>{rate.label}</small>
              <b>{rate.value}</b>
            </span>
          )}
          <h3 className="cc2__title">{title}</h3>
          {text && <p className="cc2__text">{text}</p>}
          {rest.length > 0 && (
            <span className="cc2__chips">
              {rest.map((s, i) => (
                <span key={i}>
                  <small>{s.label}</small>
                  {s.value}
                </span>
              ))}
            </span>
          )}
          <span className="cc2__more">
            {more}
            <span className="cc2__go">
              <Icon name="arrowUR" size={18} />
            </span>
          </span>
        </span>
      </span>
    </SmartLink>
  );
}
