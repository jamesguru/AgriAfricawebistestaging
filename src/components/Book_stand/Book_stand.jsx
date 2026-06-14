import React from 'react'
import { GreenButton } from '../Buttons/Buttons';
import { RouteSelect } from '@/utils';

const Book_stand = () => {
  return (
    <>
      <section className="md:pt-16 pt-5">
        <div className="container">
          <div className="bg-primary-blue md:p-16 py-7 px-9 flex justify-between md:items-center items-start md:flex-row flex-col">
            <p className="md:text-[28px] text-[21px] font-normal md:leading-10 leading-7 text-white md:pb-0 pb-5">
              Are you interested in Exhibiting instead?
            </p>
            <GreenButton pathName={RouteSelect.exhibitors.page} className="px-5 py-3">
              Exhibitor Information
            </GreenButton>
          </div>
        </div>
      </section>
    </>
  );
}

export default Book_stand