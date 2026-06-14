import React from 'react'
import SeminarTabList from './SeminarList';
import GlobalHeader from '../../components/Header/GlobalHeader'
import { PAGESEMINAR } from '@/utils';

export const metadata = {
  title: PAGESEMINAR,
  description: PAGESEMINAR,
};


const page = () => {
  return (
    <>
      <GlobalHeader type={"visitor"} title={"Seminar List"} />
      <section>
        <SeminarTabList />
      </section>
    </>
  );
};


export default page