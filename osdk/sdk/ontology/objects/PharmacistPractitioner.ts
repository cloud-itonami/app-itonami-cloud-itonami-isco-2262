import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorGate } from './GovernorGate.js';
import type { PrescriptionRecord } from './PrescriptionRecord.js';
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

export namespace PharmacistPractitioner {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateId'
    | 'governanceStatus'
    | 'iscoCode'
    | 'lastActiveAt'
    | 'licenseNumber'
    | 'practiceStatus'
    | 'practitionerId'
    | 'prescriptionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingPractitioner: $SingleLinkAccessor<GovernorGate>;
    readonly prescribingPractitioner: $SingleLinkAccessor<PrescriptionRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastActiveAt'
     */
    readonly lastActiveAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseNumber'
     */
    readonly licenseNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PracticeStatus'
     */
    readonly practiceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PractitionerId'
     */
    readonly practitionerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PrescriptionId'
     */
    readonly prescriptionId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PharmacistPractitioner, PharmacistPractitioner.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PharmacistPractitioner.Props = keyof PharmacistPractitioner.Props,
  > = $Osdk.Instance<PharmacistPractitioner, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PharmacistPractitioner.Props = keyof PharmacistPractitioner.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PharmacistPractitioner extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PharmacistPractitioner';
  primaryKeyApiName: 'practitionerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PharmacistPractitioner.ObjectSet;
    props: PharmacistPractitioner.Props;
    linksType: PharmacistPractitioner.Links;
    strictProps: PharmacistPractitioner.StrictProps;
    requiredProps: 'practitionerId';
    apiName: 'PharmacistPractitioner';
    description: 'A licensed pharmacist who governs dispensing actions and maintains patient care records.';
    displayName: 'Licensed Pharmacist';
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
      governingPractitioner: $ObjectMetadata.Link<GovernorGate, false>;
      prescribingPractitioner: $ObjectMetadata.Link<PrescriptionRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'practitionerId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastActiveAt'
       */
      lastActiveAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseNumber'
       */
      licenseNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PracticeStatus'
       */
      practiceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PractitionerId'
       */
      practitionerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrescriptionId'
       */
      prescriptionId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PharmacistPractitioner';
    status: 'ACTIVE';
    titleProperty: 'practitionerId';
    type: 'object';
    visibility: undefined;
  };
}

export const PharmacistPractitioner = {
  type: 'object',
  apiName: 'PharmacistPractitioner',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'practitionerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PharmacistPractitioner',
  },
} satisfies PharmacistPractitioner & { internalDoNotUseMetadata: { rid: string } } as PharmacistPractitioner;
