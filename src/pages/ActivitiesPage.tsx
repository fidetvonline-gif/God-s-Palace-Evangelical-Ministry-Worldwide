import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { filterActivities, type ActivityStatus } from '../utils/churchLogic';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';

type FilterOption = 'all' | 'weekly' | ActivityStatus;

export function ActivitiesPage() {
  const [filter, setFilter] = useState<FilterOption>('all');
  const displayed =
    filter === 'weekly'
      ? filterActivities(
          churchConfig.activities.filter((a) => a.category === 'Weekly Activity'),
          'all',
        )
      : filterActivities(churchConfig.activities, filter);

  return (
    <div>
      <PageHeader
        eyebrow="Calendar & Programmes"
        breadcrumb="Activities"
        title="Weekly & Church Activities"
        description="Our weekly days of activities—Sunday Service of Delight, Monday Upperroom Experience, Thursday Bible Study, and Saturday Deliverance & Prophetic Service—alongside special programmes."
      />

      {/* Dedicated Weekly Days of Activities Schedule */}
      <section
        aria-labelledby="weekly-activities-heading"
        className="py-14 sm:py-16 bg-white border-b border-[#E2DACB]"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2DACB]">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8A6520]">
                Days of Activities · Every Week
              </p>
              <h2
                id="weekly-activities-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#171614] mt-1"
              >
                Weekly Scheduled Activities
              </h2>
            </div>
            <Link
              to="/visit"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {churchConfig.services.map((service, index) => (
              <article
                key={service.id}
                className="sanctuary-card !bg-[#FAF7F0] rounded-lg border-t-2 border-t-[#162A4C]/80 p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6520] tabular-nums">
                    0{index + 1} / {service.day}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#171614] mt-2 leading-snug">
                    {service.name}
                  </h3>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#162A4C] tabular-nums">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{service.time}</span>
                  </p>
                  <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <p className="mt-5 pt-4 border-t border-[#E2DACB] flex items-start gap-1.5 text-xs text-[#57534E]">
                  <MapPin className="w-3.5 h-3.5 text-[#8A6520] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{service.venue}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Interactive Segmented Filter Control */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E2DACB]">
            <div
              role="group"
              aria-label="Filter activities by status"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EDE2] border border-[#E2DACB] rounded-md self-start"
            >
              {(
                [
                  { id: 'all', label: 'All Activities' },
                  { id: 'weekly', label: 'Weekly Activities' },
                  { id: 'upcoming', label: 'Upcoming' },
                  { id: 'completed', label: 'Completed' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={filter === tab.id}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-white text-[#171614] shadow-xs'
                      : 'text-[#57534E] hover:text-[#171614]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#78716C] tabular-nums">
              Showing {displayed.length}{' '}
              {displayed.length === 1 ? 'activity' : 'activities'}
            </p>
          </div>

          {displayed.length === 0 ? (
            <div className="py-16 text-center sanctuary-card rounded-lg mt-8">
              <p className="font-serif text-2xl text-[#171614]">
                No activities match this filter right now.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-4 px-4 py-2 text-sm font-medium text-[#162A4C] border border-[#D6CFC3] rounded-md hover:bg-[#F2EDE2] transition-colors"
              >
                Show All Activities
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              {displayed.map((activity) => (
                <article
                  key={activity.id}
                  className="sanctuary-card group rounded-lg overflow-hidden flex flex-col md:flex-row"
                >
                  {activity.image && (
                    <div className="md:w-72 lg:w-80 shrink-0 aspect-[16/10] md:aspect-auto overflow-hidden border-b md:border-b-0 md:border-r border-[#E2DACB]">
                      <ResilientImage
                        src={activity.image}
                        alt={activity.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        containerClassName="w-full h-full min-h-[200px]"
                      />
                    </div>
                  )}

                  <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                        <span
                          className={`font-semibold uppercase tracking-wider ${
                            activity.status === 'upcoming'
                              ? 'text-[#14532D]'
                              : 'text-[#78716C]'
                          }`}
                        >
                          {activity.status}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{activity.category}</span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171614] mt-2">
                        {activity.title}
                      </h2>
                      <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed max-w-3xl">
                        {activity.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E2DACB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#57534E] tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#162A4C]" aria-hidden="true" />
                          <span>{activity.date}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#162A4C]" aria-hidden="true" />
                          <span>{activity.time}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#8A6520]" aria-hidden="true" />
                          <span>{activity.venue}</span>
                        </span>
                      </div>

                      {activity.registrationHref && activity.status === 'upcoming' && (
                        <Link
                          to={activity.registrationHref}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#162A4C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          <span>{activity.registrationLabel || 'Inquire'}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
