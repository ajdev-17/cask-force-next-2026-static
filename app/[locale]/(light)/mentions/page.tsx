import { SectionTitle } from '@/components/ui/SectionTitle'
import mentionHeaderImg from '@/public/img/mention_legal.png'
import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { Metadata } from 'next'

export async function generateMetadata(params: any): Promise<Metadata> {
  const t = await getTranslations()
  const locale = await getLocale()
  const localeCanonical = locale == 'fr' ? '' : '/' + locale
  return {
    title: t('seo.mentions.title'),
    description: t('seo.mentions.description'),
    openGraph: {
      title: t('seo.mentions.title'),
      description: t('seo.mentions.description'),
    },
    alternates: {
      canonical:
        process.env.NEXT_PUBLIC_SITE_URL + localeCanonical + t('navigations.mentions.href'),
      languages: {
        fr: '/fr',
        en: '/en',
      },
    },
  }
}

const Page: React.FC = async () => {
  return (
    <div>
      <div className="w-full lg:h-[400px] h-[250px] relative">
        <Image src={mentionHeaderImg} alt="bois" className="w-full h-full object-cover absolute " />
        <div className="md:pt-32 lg:pt-52 pt-32 relative z-10 container">
          <SectionTitle
            title="Mentions Légales"
            style="white"
            headTitle="En savoir plus sur les mentions legales"
          />
        </div>
      </div>
      <div className="container-sm lg:mt-20 mt-10 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold ">
          Mentions Légales
        </h3>
        <p>
          Conformément à l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
          l’économie numérique modifié par l’article 1er de la Loi n°2016-444 du 13 avril 2016, il
          est précisé aux utilisateurs du site caskforce.fr l’identité des différents intervenants
          dans le cadre de sa réalisation et de son suivi : Propriétaire du site internet susnommé:
        </p>
        <ul>
          <li>Cask Force</li>
          <li>13 Rue Montesquieu 16100 Cognac</li>
          <li>Siret : 93016314200019</li>
          <li>N° TVA INTRACOMMUNAUTAIRE : FR34930163142</li>
          <li>Email : contact@caskforce.fr </li>
          <li>Téléphone :06 20 45 50 49 </li>
          <li>Developpeur site : <a href="https://www.agence-web-ajdev.fr/" className='underline text-primary ' target='_blank'>AJDEV </a></li>
          <li>Hébergeur du site : Vercel</li>
        </ul>
      </div>
      <div className="container-sm mt-20 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold  ">
          Conditions générales d’utilisation
        </h3>
        <p>
          Les présentes Conditions Générales ont pour objet de définir les modalités de mise à
          disposition des services du site caskforce.fr. L’utilisation du site caskforce.fr implique
          l’acceptation pleine et entière des conditions générales d’utilisation ci-après décrites.
          Tout accès et/ou Utilisation du site caskforce.fr suppose l’acceptation et le respect de
          l’ensemble des termes des présentes Conditions et leur acceptation inconditionnelle. Dans
          le cas où l’Utilisateur ne souhaite pas accepter tout ou partie des présentes conditions
          générales, il lui est demandé de renoncer à tout usage du Service. Le site caskforce.fr
          est mis à jour régulièrement par la Société Cask Force. De la même façon, les mentions
          légales peuvent être modifiées à tout moment : elles s’imposent néanmoins à l’utilisateur
          qui est invité à s’y référer le plus souvent possible afin d’en prendre connaissance.
        </p>
      </div>
      <div className="container-sm mt-20 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold  ">
          Propriété intellectuelle et contrefaçons
        </h3>
        <p>
          La Société Cask Force. est propriétaire des droits de propriété intellectuelle ou détient
          les droits d’usage sur tous les éléments accessibles sur le site, notamment les textes,
          images, graphismes, logo, icônes, sons, logiciels. « Cask Force » est une marque déposée
          appartenant à la Société Cask Force. Toute reproduction, représentation, modification,
          publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou
          le procédé utilisé, est interdite, sauf autorisation écrite préalable de la société Cask
          Force. Les images contenus dans le site sont issues en partie de téléchargement fait sur
          le site lesmills.com par la société Cask Force ayant un abonnement et disposant des droits
          d’exploitation d’images téléchargées. Les autres sont fourni par la société Cask Force.
          Toute exploitation non autorisée du site ou de l’un des éléments qu’il contient sera
          considérée comme constitutive d’une contrefaçon et poursuivie conformément aux
          dispositions des articles L.335-2 et suivants du Code de Propriété Intellectuelle.
        </p>
      </div>
      <div className="container-sm mt-20 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold  ">
          Limitations de responsabilité
        </h3>
        <p>
          Lorsqu’il est permis aux utilisateurs de déposer du contenu sur ce site, la Société Cask
          Force. se réserve le droit de supprimer, sans mise en demeure préalable, tout contenu
          déposé qui contreviendrait à la législation applicable en France, en particulier aux
          dispositions relatives à la protection des données. Le cas échéant, la Société Cask Force.
          se réserve également la possibilité de mettre en cause la responsabilité civile et/ou
          pénale de l’utilisateur, notamment en cas de message à caractère raciste, injurieux,
          diffamant, ou pornographique, quel que soit le support utilisé (texte, photographie…).
        </p>
      </div>
      <div className="container-sm mt-20 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold  ">
          Gestion des données personnelles
        </h3>
        <p>
          Les données personnelles sont notamment protégées au titre de la loi n° 78-87 du 6 janvier
          1978, la loi n° 2004-801 du 6 août 2004, l’article L. 226-13 du Code pénal et la Directive
          Européenne du 24 octobre 1995. Le site caskforce.fr ne contient pas et n’exploite pas de
          données personnelles au titre de la loi n° 78-87 du 6 janvier 1978.
        </p>
      </div>
      <div className="container-sm mt-20 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold  ">
          Liens hypertextes, cookies et géolocalisation
        </h3>
        <p>
          La navigation sur le site caskforce.fr est susceptible de provoquer l’installation de
          cookie(s) sur l’ordinateur de l’utilisateur. Un cookie est un fichier de petite taille,
          qui ne permet pas l’identification de l’utilisateur, mais qui enregistre des informations
          relatives à la navigation d’un ordinateur sur un site. Les données ainsi obtenues visent à
          faciliter la navigation ultérieure sur le site, et ont également vocation à permettre
          diverses mesures de fréquentation. Le refus d’installation d’un cookie peut entraîner
          l’impossibilité d’accéder à certains services. L’utilisateur peut toutefois configurer son
          ordinateur de la manière suivante, pour refuser l’installation des cookies. Le site
          caskforce.fr peut être amené à adapter certains de ces contenus en fonction de la
          localisation géographique présumée du visiteur. Les informations de géolocalisation sont
          fournies par des tiers en fonction du lieu d’où l’utilisateur se connecte au site. Elles
          ne sont en aucun cas stockées ou exploitées.
        </p>
      </div>
      <div className="container-sm mt-20 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold  ">
          Hébergement de contenus fournis par des tiers
        </h3>
        <p>
          Certaines sections de ce site et notamment les pages des clubs sont des espaces gérés
          librement par chaque licencié indépendant exploitant le Club concerné. Les franchisés
          publient également sur ce site des promotions, informations, publicités et autres avis
          liés à leurs exploitations et leur zone de chalandise. L’attention de l’internaute est
          portée sur le fait que chaque club est géré par un Licencié indépendant. Ainsi la Société
          Cask Force n’est pour les contenus spécifiques aux clubs que l’hébergeur d’un contenu
          produit par un tiers et qu’il ne contrôle pas. La société ne saurait être tenue
          responsable du contenu et des éventuelles modifications ultérieures publiées directement
          par ces tiers. Si des contenus illégaux, erronés ou incomplets sont proposés lors de
          l’utilisation de ces pages, seule la responsabilité de l’auteur de la page incriminée
          pourra être engagée et non celle de la société Cask Force. La responsabilité de la Société
          Cask Force. pourra être engagée uniquement dans le cas où elle avait connaissance des
          contenus et qu’il lui était techniquement possible d’empêcher l’utilisation de ce site si
          les contenus sont contraires à la loi.
        </p>
      </div>
      <div className="container-sm mt-20 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold  ">
          Droit applicable et attribution de juridiction
        </h3>
        <p>
          Les règles en matière de droit, applicables aux contenus et aux transmissions de données
          sur et autour du site caskforce.fr, sont déterminées par la loi française. En cas de
          litige, n’ayant pu faire l’objet d’un accord à l’amiable, seuls les tribunaux français du
          ressort de la juridiction de Paris sont compétents.
        </p>
      </div>
      <div className="container-sm mt-20 text-15">
        <h3 className="text-secondary font-spectra text-3xl lg:mb-10 mb-2 font-bold  ">
          Médiation
        </h3>
        <p>
          Conformément aux articles du code de la consommation L611-1 et ss et R612-1 et ss, il est
          prévu que pour tout litige de nature contractuelle portant sur l’exécution du contrat de
          vente/ou la prestation de services n’ayant pu être résolu dans le cadre d’une réclamation
          préalablement introduite auprès du service clients Cask Force, le Consommateur pourra
          recourir gratuitement à la médiation. Il contactera l’Association Nationale des Médiateurs
          (ANM) soit par courrier en écrivant au 62, rue Tiquetonne 75002 PARIS soit par e-mail en
          remplissant le formulaire de saisine en ligne à l’adresse suivante: www.anm-conso.com
        </p>
      </div>
    </div>
  )
}
export default Page
