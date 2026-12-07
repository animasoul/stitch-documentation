import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * A version the current plugin release was tested with, from `testedWith`
 * in docusaurus.config.js, so it is set in one place.
 *
 * Usage in MDX: <TestedVersion of="wordpress" />, "woocommerce" or "php".
 */
export default function TestedVersion({of}) {
  const {siteConfig} = useDocusaurusContext();
  return <>{siteConfig.customFields.testedWith[of]}</>;
}
