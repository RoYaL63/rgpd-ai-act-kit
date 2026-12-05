---
titre: "Code des postes et des communications électroniques, art. L.34-5 (prospection directe) et textes liés du Code de la consommation (démarchage téléphonique)"
mis_a_jour: 2026-12-05
source_url: https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155961
---

# CPCE art. L.34-5 – prospection directe par voie électronique

Textes reproduits depuis Légifrance (version en vigueur au 5 décembre 2026). Les textes législatifs sont librement réutilisables. Seule la version publiée sur Légifrance fait foi.

## Code des postes et des communications électroniques, article L.34-5

[Légifrance – LEGIARTI000042155961](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155961) · En vigueur depuis le 26 juillet 2020 (modifié par la loi n° 2020-901 du 24 juillet 2020, art. 8) · Transpose l'art. 13 de la directive 2002/58/CE

> Est interdite la prospection directe au moyen de système automatisé de communications électroniques au sens du 6° de l'article L. 32, d'un télécopieur ou de courriers électroniques utilisant les coordonnées d'une personne physique, abonné ou utilisateur, qui n'a pas exprimé préalablement son consentement à recevoir des prospections directes par ce moyen.
>
> Pour l'application du présent article, on entend par consentement toute manifestation de volonté libre, spécifique et informée par laquelle une personne accepte que des données à caractère personnel la concernant soient utilisées à fin de prospection directe.
>
> Constitue une prospection directe l'envoi de tout message destiné à promouvoir, directement ou indirectement, des biens, des services ou l'image d'une personne vendant des biens ou fournissant des services. Pour l'application du présent article, les appels et messages ayant pour objet d'inciter l'utilisateur ou l'abonné à appeler un numéro surtaxé ou à envoyer un message textuel surtaxé relèvent également de la prospection directe.
>
> Toutefois, la prospection directe par courrier électronique est autorisée si les coordonnées du destinataire ont été recueillies auprès de lui, dans le respect des dispositions de la loi n° 78-17 du 6 janvier 1978 relative à l'informatique, aux fichiers et aux libertés, à l'occasion d'une vente ou d'une prestation de services, si la prospection directe concerne des produits ou services analogues fournis par la même personne physique ou morale, et si le destinataire se voit offrir, de manière expresse et dénuée d'ambiguïté, la possibilité de s'opposer, sans frais, hormis ceux liés à la transmission du refus, et de manière simple, à l'utilisation de ses coordonnées au moment où elles sont recueillies et chaque fois qu'un courrier électronique de prospection lui est adressé au cas où il n'aurait pas refusé d'emblée une telle exploitation.
>
> Dans tous les cas, il est interdit d'émettre, à des fins de prospection directe, des messages au moyen de système automatisé de communications électroniques au sens du 6° de l'article L. 32, télécopieurs et courriers électroniques, sans indiquer de coordonnées valables auxquelles le destinataire puisse utilement transmettre une demande tendant à obtenir que ces communications cessent sans frais autres que ceux liés à la transmission de celle-ci. Il est également interdit de dissimuler l'identité de la personne pour le compte de laquelle la communication est émise et de mentionner un objet sans rapport avec la prestation ou le service proposé.
>
> La Commission nationale de l'informatique et des libertés veille, pour ce qui concerne la prospection directe utilisant les coordonnées d'un abonné ou d'une personne physique, au respect des dispositions du présent article en utilisant les compétences qui lui sont reconnues par la loi n° 78-17 du 6 janvier 1978 précitée. A cette fin, elle peut notamment recevoir, par tous moyens, les plaintes relatives aux manquements aux dispositions du présent article.
>
> Les manquements aux dispositions du présent article sont recherchés et constatés par les agents mentionnés aux articles L. 511-3 et L. 511-21 du code de la consommation, dans les conditions prévues à l'article L. 511-5 du même code.
>
> Sous réserve qu'il n'ait pas été fait application de l'article L. 36-11 et en vue d'assurer la protection du consommateur, les manquements au présent article sont sanctionnés par une amende administrative, prononcée par l'autorité administrative chargée de la concurrence et de la consommation dans les conditions prévues au chapitre II du titre II du livre V du code de la consommation, dont le montant ne peut excéder 75 000 € pour une personne physique et 375 000 € pour une personne morale.
>
> Lorsque l'autorité mentionnée au huitième alinéa du présent article a prononcé une amende administrative en application du même présent article, l'autorité mentionnée à l'article L. 36-11 veille, si elle prononce à son tour une sanction, à ce que le montant global des sanctions prononcées contre la même personne à raison des mêmes faits n'excède pas le maximum légal le plus élevé.
>
> Un décret en Conseil d'Etat précise en tant que de besoin les conditions d'application du présent article, notamment eu égard aux différentes technologies utilisées.

**Note Légifrance (QPC)** : par une décision n° 2026-1210 QPC du 25 juin 2026, le Conseil constitutionnel a déclaré contraires à la Constitution les **sixième, huitième et avant-dernier alinéas** de l'article L. 34-5, dans leur rédaction issue de la loi n° 2020-901 du 24 juillet 2020. Ces alinéas portent sur la compétence de la CNIL, l'amende administrative DGCCRF et le plafonnement du cumul. **L'abrogation est reportée au 31 octobre 2027.** Jusqu'à une nouvelle loi ou jusqu'à cette date, des poursuites ne peuvent être engagées ou continuées sur le fondement de L. 34-5 par l'une des autorités compétentes lorsque des premières poursuites ont déjà été engagées pour les mêmes faits et contre la même personne devant une autre de ces autorités, ou lorsque la personne a déjà été définitivement sanctionnée. *Les règles de fond (alinéas 1 à 5) ne sont pas affectées.*

### Lecture rapide pour un dev

| Alinéa | Contenu | Conséquence pratique |
|---|---|---|
| 1 | Consentement préalable pour la prospection par e-mail, SMS, automate ou fax vers une **personne physique** | Case non pré-cochée par canal, preuve |
| 2 | Définition du consentement | Libre, spécifique, informé (lire avec RGPD art. 4.11 et 7) |
| 3 | Définition de la prospection directe | Inclut la promotion de « l'image » d'une entreprise (ex. newsletter de marque) |
| 4 | Exception « clients / produits analogues » | Uniquement après une vente ou une prestation, même entreprise, opposition à la collecte **et** dans chaque message |
| 5 | Mentions obligatoires dans tous les cas | Désinscription valable et gratuite, identité de l'émetteur, objet non trompeur |
| 6 à 10 | Contrôle et sanctions (CNIL, DGCCRF) | Alinéas 6, 8 et avant-dernier jugés inconstitutionnels, abrogation reportée au 31 octobre 2027 |

*La règle « B2B » (pas de consentement si le message est en rapport avec la profession) n'est **pas** écrite dans le texte : c'est la doctrine de la CNIL. Voir [../themes/prospection-commerciale.md](../themes/prospection-commerciale.md).*

---

## Textes liés : démarchage téléphonique (Code de la consommation)

### Article L.223-1

[Légifrance – section L.223-1 à L.223-7](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032221441/) · En vigueur depuis le **11 août 2026** (modifié par la loi n° 2025-594 du 30 juin 2025, art. 13)

> Il est interdit de démarcher par téléphone, directement ou par l'intermédiaire d'un tiers agissant pour son compte, un consommateur qui n'a pas exprimé préalablement son consentement à faire l'objet de prospections commerciales par ce moyen.
>
> Pour l'application du présent article, on entend par consentement toute manifestation de volonté libre, spécifique, éclairée, univoque et révocable par laquelle une personne accepte, par un acte positif clair, que des données à caractère personnel la concernant soient utilisées à des fins de prospection commerciale par voie téléphonique.
>
> Il appartient au professionnel d'apporter la preuve que le consentement du consommateur a été recueilli dans les conditions prévues au deuxième alinéa.
>
> L'interdiction prévue au premier alinéa n'est pas applicable lorsque la sollicitation intervient dans le cadre de l'exécution d'un contrat en cours et a un rapport avec l'objet de ce contrat, y compris lorsqu'il s'agit de proposer au consommateur des produits ou des services afférents ou complémentaires à l'objet du contrat en cours ou de nature à améliorer ses performances ou sa qualité.
>
> Toute prospection commerciale de consommateurs par des professionnels, par voie téléphonique, ayant pour objet l'offre de prestations de service, la vente d'équipements ou la réalisation de travaux pour des logements en vue de leur adaptation au vieillissement ou au handicap ou de la réalisation d'économies d'énergie ou de la production d'énergies renouvelables est interdite, à l'exception des sollicitations intervenant dans le cadre de l'exécution d'un contrat en cours au sens du quatrième alinéa du présent article.
>
> Un décret, pris après avis du Conseil national de la consommation, détermine les jours et horaires ainsi que la fréquence auxquels la prospection commerciale par voie téléphonique peut avoir lieu lorsqu'elle est autorisée en application du présent article. Toutefois, le professionnel peut solliciter le consommateur en dehors des jours et horaires prévus par le décret si le consommateur consent explicitement à être appelé à une date et à un horaire précisément spécifiés et que le professionnel peut en attester.
>
> Les professionnels respectent un code de bonnes pratiques qui détermine les règles déontologiques applicables au démarchage téléphonique. Ce code de bonnes pratiques, rendu public, est élaboré par les professionnels opérant dans le secteur de la prospection commerciale par voie téléphonique. Il est, en tant que de besoin, précisé par décret.
>
> Tout professionnel ayant tiré profit de sollicitations commerciales de consommateurs réalisées par voie téléphonique en violation des dispositions du présent article est présumé responsable du non-respect de ces dispositions, sauf s'il démontre qu'il n'est pas à l'origine de leur violation.
>
> Tout contrat conclu avec un consommateur à la suite d'un démarchage téléphonique réalisé en violation des dispositions du présent article est nul.
>
> Les modalités d'application du présent article sont précisées par décret en Conseil d'Etat.

### Article L.223-2

En vigueur depuis le 11 août 2026

> Lorsqu'un professionnel recueille les données téléphoniques d'un consommateur, il informe celui-ci que toute sollicitation téléphonique effectuée à des fins commerciales, sauf si elle intervient dans le cadre de l'exécution d'un contrat en cours au sens du quatrième alinéa de l'article L. 223-1, suppose son consentement préalable. Lorsque ce recueil de données téléphoniques se fait à l'occasion de la conclusion d'un contrat, le contrat mentionne, de manière claire et compréhensible, qu'il est interdit de démarcher par téléphone un consommateur sans son consentement préalable.

### Article L.223-5

En vigueur depuis le 11 août 2026

> L'interdiction prévue à l'article L. 223-1 ne s'applique pas à la prospection en vue de la fourniture de journaux, de périodiques ou de magazines.
>
> Un décret, pris après avis du Conseil national de la consommation, détermine les jours et horaires ainsi que la fréquence auxquels cette prospection est autorisée.

*Les art. L.223-3 (interdiction de vendre des fichiers de personnes inscrites sur Bloctel) et L.223-4 (organisme gestionnaire de la liste d'opposition) sont **abrogés depuis le 11 août 2026**.*

### Article L.223-7

En vigueur depuis le 1er juillet 2016

> Les conditions de la prospection directe au moyen d'un automate d'appel, d'un télécopieur ou d'un courrier électronique sont prévues à l'article L. 34-5 du code des postes et des communications électroniques.

### Article L.242-16 (sanction)

[Légifrance – LEGIARTI000042155954](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155954) · En vigueur depuis le 26 juillet 2020

> Tout manquement aux dispositions des articles L. 223-1 à L. 223-5 est passible d'une amende administrative dont le montant ne peut excéder 75 000 € pour une personne physique et 375 000 € pour une personne morale.
> Cette amende est prononcée dans les conditions prévues au chapitre II du titre II du livre V.
>
> Par dérogation au premier alinéa de l'article L. 522-6, la décision prononcée en application du présent article par l'autorité administrative chargée de la concurrence et de la consommation est publiée aux frais de la personne sanctionnée.
>
> L'autorité administrative chargée de la concurrence et de la consommation peut décider de reporter la publication d'une décision, de publier cette dernière sous une forme anonymisée ou de ne pas la publier dans l'une ou l'autre des circonstances suivantes :
>
> 1° Lorsque la publication de la décision est susceptible de causer à la personne en cause un préjudice grave et disproportionné ;
>
> 2° Lorsque la publication serait de nature à perturber gravement le déroulement d'une enquête ou d'un contrôle en cours.

### Articles R.223-1 à R.223-4 (décret n° 2026-662 du 23 juillet 2026)

[Légifrance – JORFTEXT000054483939](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054483939) · JORF n° 0172 du 25 juillet 2026 · En vigueur le 11 août 2026

> « Art. R. 223-1. - I. - Pour l'application des trois premiers alinéas de l'article L. 223-1, préalablement à toute sollicitation d'un consommateur par voie téléphonique à des fins de prospection commerciale, le professionnel ou le tiers agissant pour son compte recueille son consentement par l'intermédiaire d'une demande claire et compréhensible. Cette demande comprend les éléments suivants :
> « 1° L'identité du professionnel et, le cas échéant, celle du tiers agissant pour son compte ainsi que la nature des biens ou services pour lesquels le consentement du consommateur est sollicité ;
> « 2° La proposition faite au consommateur en vue de consentir ou non à être appelé à des fins commerciales par téléphone par la personne et pour l'objet du démarchage mentionnés au 1° ;
> « 3° La période pendant laquelle le consommateur consent à être démarché, qui ne peut excéder un an à compter de la date de recueil du consentement ;
> « 4° L'indication que le consommateur a la possibilité de retirer son consentement à tout moment, y compris pendant la période mentionnée au 3°, et les modalités par lesquelles ce retrait peut, conformément à l'article R. 223-3, être exercé ;
> « 5° L'indication que le consommateur pourra accéder, à sa demande, au support durable comportant, en application de l'article R. 223-2, la preuve de son consentement.
> « Ces informations peuvent être délivrées conjointement à celles requises en application du règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données, et abrogeant la directive 95/46/CE.
> « Le consentement recueilli ne peut faire l'objet d'un renouvellement tacite ni être considéré comme tacitement reconduit à l'expiration du délai mentionné au 3°.
> « II. - Le consommateur ne peut être regardé comme ayant consenti au démarchage téléphonique lorsqu'au moins l'une des conditions suivantes est remplie :
> « 1° Toutes les informations mentionnées au I du présent article ne lui ont pas été données ou ne figurent pas sur la preuve de consentement mentionnée à l'article R. 223-2 ;
> « 2° L'appel intervient en dehors de la période mentionnée au 3° du I du présent article ou, le cas échéant, de la date ou des jours et horaires autorisés en application des dispositions du sixième alinéa de l'article L. 223-1 ;
> « 3° Le consentement ne résulte pas d'un acte positif clair. Ne constituent notamment pas un acte positif clair une mention prérédigée sur un document par laquelle le consommateur reconnaît, sans qu'aucun accord exprès de sa part ne soit nécessaire, consentir à être appelé, ou le simple fait qu'il poursuive sa navigation sur un site internet.
>
> « Art. R. 223-2. - Le professionnel se dote d'un dispositif permettant la conservation et l'archivage sous format numérique des informations prévues au I de l'article R. 223-1, de la date et de l'heure à laquelle le consommateur a donné son consentement ainsi que, le cas échéant, de la date et de l'horaire auxquels il accepte d'être appelé lorsque ceux-ci se trouvent en dehors des jours et plages horaires mentionnés au sixième alinéa de l'article L. 223-1.
> « Ces éléments sont conservés pendant une période de trois ans à compter de la date de recueil du consentement. Ils peuvent être conservés au-delà de cette période pour une durée n'excédant pas celle de l'exercice ou de la défense des droits en justice du professionnel.
> « Pendant la période de trois ans mentionnée à l'alinéa précédent, le professionnel ou, le cas échéant, le tiers agissant pour son compte, fournit gratuitement sur un support durable, dans un délai raisonnable et de manière individualisée, au consommateur qui en fait la demande, la preuve de son consentement, comprenant les informations mentionnées au premier alinéa du présent article.
> « Ce support durable peut consister dans l'accès à une interface en ligne dédiée. Dans ce cas, cet accès est garanti par une authentification sécurisée qui ne peut consister en la création d'un compte client ou en la réalisation de toute autre démarche imposant un traitement de données à caractère personnel autre que celui engendré par le recueil du consentement.
>
> « Art. R. 223-3. - Le professionnel permet au consommateur de retirer à tout moment son consentement au démarchage téléphonique selon des modalités qui ne peuvent pas être plus complexes que celles de son recueil. Ce retrait peut être exprimé oralement.
>
> « Art. R. 223-4. - Pour l'application du cinquième alinéa de l'article L. 223-1, n'est pas considéré comme une prospection commerciale par voie téléphonique relative aux produits et services mentionnés à cet alinéa, l'appel d'un consommateur par un professionnel en vue de répondre à une demande d'information émanant de ce consommateur, sous réserve du respect des conditions suivantes :
> « 1° Le professionnel peut justifier de la réalité de la demande d'information du consommateur ;
> « 2° L'appel est passé dans les cinq jours ouvrables suivant la demande du consommateur ;
> « 3° L'objet de l'appel ne concerne que les biens ou services pour lesquels le consommateur a demandé à être appelé.
> « Le professionnel conserve et archive sous format numérique ces justifications pendant une période de trois ans à compter de la date de la demande d'information du consommateur. Il peut les conserver au-delà de cette période pour une durée n'excédant pas celle liée à l'exercice ou à la défense de ses droits en justice. »

*Jours et horaires (art. D.223-9, selon la CNIL) : du lundi au vendredi, de 10 h à 13 h et de 14 h à 20 h, hors jours fériés, sauf accord exprès du consommateur pour un autre créneau précis.*
