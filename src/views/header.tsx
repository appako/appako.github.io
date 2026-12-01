import { FC } from 'react';

export type PrintHeaderProps = {
  firstName: string;
  lastName: string;
  job: string;
  photo: string;
  country: string;
  phone: string;
  email: string;
  links: string[];
  languages: string;
};

export const PrintHeader: FC<PrintHeaderProps> = ({
  firstName,
  lastName,
  job,
  photo,
  country,
  phone,
  email,
  links,
  languages,
}) => {
  return (
    <header className="print-header">
      <img src={photo} alt={`${firstName} ${lastName}`} className="print-header-photo" />
      <div>
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          {firstName} {lastName}
        </h1>
        <h3 className="uppercase text-xs tracking-widest text-gray-500 mb-2">{job}</h3>
        <div className="text-xs text-gray-700 space-y-0.5">
          <div>
            {country} · <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a> ·{' '}
            <a href={`mailto:${email}`}>{email}</a>
          </div>
          <div>
            {links.map((url, i) => (
              <span key={url}>
                {i > 0 && ' · '}
                <a href={url}>{url.replace(/^https?:\/\//, '')}</a>
              </span>
            ))}
          </div>
          <div>{languages}</div>
        </div>
      </div>
    </header>
  );
};
