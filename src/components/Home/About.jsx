import React from 'react';

const About = () => {
  return (
    <section className="bg-[#004787] pt-24 pb-12 px-8 text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 id="about-us-title" className="text-4xl lg:text-6xl font-playfair font-medium leading-[1.1] tracking-tight uppercase">About us</h2>
          </div>
          <div className="space-y-8">
            <p className="font-lato text-lg opacity-80 leading-relaxed">
              At Enrich Investments, we view wealth not as a collection of assets, but as a living architecture for the future. Our philosophy merges institutional-grade rigor with a bespoke advisory approach, ensuring that every strategic move strengthens the foundation of your family's heritage. We believe in the power of enduring value over transient gains.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden group">
            <img alt="Grand architectural interior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMyDK8VVkb5nbGDXiCixVvoOa7-9PXYjyrafHVPOzjLkIQB9wrjlJ9P6BS6IJbz-9t-PjGQCXnSe3cOiSHPoNLInyJNV861tZ7nWooSM2imWSvQK8WwCnzvp_YVKg_CipfBjOtcgMWJal7_2W8gTzRRQVmOloXV-1ka5ZwwFxTWRLL1HG9N-lMxprbm5gXqkhGD0QlepB4Q8vmbckHxH7MxPRdIdX2lo1MpQ7Ll3kvTnfJsOPhlqp4sAsLK1xs1ikQYYj7hObif0c" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden group">
            <img alt="Modern global financial center" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeIapn3TqM7je598hjuvT7JBCwCVBn7oW1jPxRzokadWH_0EO7uajnWx3of3vIscul0hoLLHjTkX1NnQlaKsfHtPjZdT0qk6WHuGfBbyZ4RocW_n6zq_6WFhxMibfZIzVWRdpOW2pqXbOSvv1mrLg398D4wbhlGAQZZvY9exnMWNSHgIYJsW0DdP3RuaaTVC7cZg3YKvJ-EEgmduW343369c6jTrCkWviERb0oBFcaYpwWyO5_2eDgiLe00e8ApBSXuDBQv5JUwBs" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden group">
            <img alt="Strategic planning session" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmo_KybGwMTAu30AkbQs7Ul5Q9rnscfgTsjneq69LlQ6HjRUfnq-2U9kz1GEPjjmpB8aQiLbHDb5JTRAovDDVPYdTWm7o3Vx87msPkDz7xDTern08qxJ3serWno1kG_3dvYxkK_46vFaC6OVfd93zYpRPE-rJnafDnRApvHFBx3i9-t4i90-GO50jx1jDSRoQM0GagqPf2t-J7FzvEA7Q9Hvcsu5mPLXGaP3Yf8O_vQHJpnYws6LZrv6wxHk2Mki28lkQwSk02DxY" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden group">
            <img alt="High-end metropolitan landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfiD2kVkID95jMp-TlgSUSDp-RZj7cjQxcjnQsinCqWwiXxXJSu4wW-r9kILc82NxmaHVU3nl__579F-JhNt7Ocy_4r54v9k5_BtZ90m0YXrjgAll3TE7K-9PoeNngF3Tjlmk4ufkG-5tg_W7vt-NPWpUva0s54o2jr-ec25azbAWntjRPvzr9TBlwHvEhxONUBZqqQ8ibtCJu4pBRf6A2_v5AT1C2kSyV29YSNObVEKOwiyoFpq7Kl1PyAOcva7dpuOUIHKE-_Rc" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;