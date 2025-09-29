import { FOOTER_CONSTANTS } from '@/constants/footer';

export default function Footer() {
  return (
    <footer className="bg-white">
      <section className="px-4 py-6">
        <div className="max-w-sm mx-auto space-y-4">
          <img src="/assets/SRA_Logo.png" alt="SRA Logo" />

          <article className="text-xs text-gray-700 leading-relaxed space-y-3">
            <p>{FOOTER_CONSTANTS.LEGAL_TEXT.COMPANY_INFO}</p>
            <p>{FOOTER_CONSTANTS.LEGAL_TEXT.DISCLAIMER}</p>
            <p>{FOOTER_CONSTANTS.LEGAL_TEXT.AVERAGE_CLAIM}</p>
            <p>{FOOTER_CONSTANTS.LEGAL_TEXT.MAX_CLAIM}</p>
            <p>{FOOTER_CONSTANTS.LEGAL_TEXT.INDUSTRY_RESEARCH}</p>

            <section className="space-y-2">
              <h3 className="font-medium text-gray-900">
                {FOOTER_CONSTANTS.PRIVACY.HEADING}
              </h3>
              <p>
                {FOOTER_CONSTANTS.PRIVACY.TEXT.split('Privacy Policy')[0]}
                <span className="underline">Privacy Policy</span>
                {
                  FOOTER_CONSTANTS.PRIVACY.TEXT.split(
                    'Privacy Policy'
                  )[1].split('Complaints Procedure')[0]
                }
                <span className="underline">Complaints Procedure</span>
                {FOOTER_CONSTANTS.PRIVACY.TEXT.split('Complaints Procedure')[1]}
              </p>
            </section>

            <p>{FOOTER_CONSTANTS.LEGAL_TEXT.VERIFICATION}</p>
          </article>
        </div>
      </section>

      <nav className="bg-black w-full py-4">
        <div className="flex justify-center space-x-4 text-xs text-white">
          <a href="#" className="hover:underline">
            {FOOTER_CONSTANTS.NAVIGATION.TERMS}
          </a>
          <a href="#" className="hover:underline">
            {FOOTER_CONSTANTS.NAVIGATION.COMPLAINTS}
          </a>
          <a href="#" className="hover:underline">
            {FOOTER_CONSTANTS.NAVIGATION.PRIVACY}
          </a>
        </div>
      </nav>
    </footer>
  );
}
