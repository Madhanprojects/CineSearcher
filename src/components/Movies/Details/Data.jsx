import { t } from "i18next";
import { Typography } from "neetoui";

import defaultImage from "../../../assets/image-not-found.avif";

export const Data = ({ data }) => (
  <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
    <div className="col-span-1">
      <img
        alt={data?.Title}
        className="h-auto w-full rounded-lg object-cover shadow-sm"
        src={data?.Poster}
        onError={e => {
          e.target.onerror = null;
          e.target.src = defaultImage;
        }}
      />
    </div>
    <div className="col-span-2 space-y-2.5">
      <Typography
        className="italic text-gray-600"
        lineHeight="normal"
        style="body2"
      >
        {data?.Plot !== "N/A" ? data?.Plot : t("movies.details.noPlot")}
      </Typography>
      <Typography lineHeight="normal" style="body2">
        <strong>{t("movies.details.director")} </strong>
        {data?.Director !== "N/A"
          ? data?.Director
          : t("movies.details.noDirector")}
      </Typography>
      <Typography lineHeight="normal" style="body2">
        <strong>{t("movies.details.actors")} </strong>
        {data?.Actors !== "N/A" ? data?.Actors : t("movies.details.noActors")}
      </Typography>
      <Typography lineHeight="normal" style="body2">
        <strong>{t("movies.details.boxOffice")} </strong>
        {data?.BoxOffice !== "N/A"
          ? data?.BoxOffice
          : t("movies.details.noBoxOffice")}
      </Typography>
      <Typography lineHeight="normal" style="body2">
        <strong>{t("movies.details.year")} </strong>
        {data?.Year !== "N/A" ? data?.Year : t("common.notAvailable")}
      </Typography>
      <Typography lineHeight="normal" style="body2">
        <strong>{t("movies.details.runtime")} </strong>
        {data?.Runtime !== "N/A"
          ? data?.Runtime
          : t("movies.details.noRuntime")}
      </Typography>
      <Typography lineHeight="normal" style="body2">
        <strong>{t("movies.details.language")} </strong>
        {data?.Language !== "N/A"
          ? data?.Language
          : t("movies.details.noLanguage")}
      </Typography>
      <Typography lineHeight="normal" style="body2">
        <strong>{t("movies.details.rated")} </strong>
        {data?.Rated !== "N/A" ? data?.Rated : t("movies.details.noRatings")}
      </Typography>
    </div>
  </div>
);
