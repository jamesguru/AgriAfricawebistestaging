import React from 'react';
import { GreenButton } from "../Buttons/Buttons";
import { RouteSelect } from '@/utils';

const Free_E_Ticket = () => {
  return (
    <>
      <section className="md:pt-16 pt-5">
        <div className="container">
          <div className="bg-primary-orange lg:p-16 py-7 px-9 flex justify-between md:items-center items-start md:flex-row flex-col">
            <p className="md:text-[28px] text-[21px] font-normal md:leading-10 leading-7 text-black] md:pb-0 pb-5 md:text-left text-center m-auto md:ml-0">
              Interested in just visiting?
            </p>
            <GreenButton pathName={RouteSelect.visitor.page} className="px-5 py-3 mx-auto md:mr-0 w-fit">
              Visitor Information
            </GreenButton>
          </div>
        </div>
      </section>
    </>
  );
}

export default Free_E_Ticket