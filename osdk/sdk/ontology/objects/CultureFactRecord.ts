import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernanceRecord } from './GovernanceRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CultureFactRecord {
  export type PropertyKeys =
    | 'confidenceScore'
    | 'createdAt'
    | 'cultureFactId'
    | 'egressPermitted'
    | 'executionMode'
    | 'factCategory'
    | 'governanceStatus'
    | 'lastVerified'
    | 'sourceReference'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly informingRecords: GovernanceRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CultureFactId'
     */
    readonly cultureFactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactCategory'
     */
    readonly factCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerified'
     */
    readonly lastVerified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceReference'
     */
    readonly sourceReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CultureFactRecord, CultureFactRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CultureFactRecord.Props = keyof CultureFactRecord.Props,
  > = $Osdk.Instance<CultureFactRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CultureFactRecord.Props = keyof CultureFactRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CultureFactRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CultureFactRecord';
  primaryKeyApiName: 'cultureFactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CultureFactRecord.ObjectSet;
    props: CultureFactRecord.Props;
    linksType: CultureFactRecord.Links;
    strictProps: CultureFactRecord.StrictProps;
    requiredProps: 'cultureFactId';
    apiName: 'CultureFactRecord';
    description: "A structured fact about Palau's cultural and regulatory context used by the compliance governor for contextual reasoning.";
    displayName: 'Culture Fact Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      informingRecords: $ObjectMetadata.Link<GovernanceRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cultureFactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CultureFactId'
       */
      cultureFactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactCategory'
       */
      factCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerified'
       */
      lastVerified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceReference'
       */
      sourceReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CultureFactRecord';
    status: 'ACTIVE';
    titleProperty: 'cultureFactId';
    type: 'object';
    visibility: undefined;
  };
}

export const CultureFactRecord = {
  type: 'object',
  apiName: 'CultureFactRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cultureFactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CultureFactRecord',
  },
} satisfies CultureFactRecord & { internalDoNotUseMetadata: { rid: string } } as CultureFactRecord;
