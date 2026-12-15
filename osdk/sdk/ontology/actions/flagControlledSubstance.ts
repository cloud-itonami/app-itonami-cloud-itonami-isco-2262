import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagControlledSubstance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    controlledSubstance: {
      displayName: 'ControlledSubstance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dosageInstructions: {
      displayName: 'DosageInstructions';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    drugCode: {
      displayName: 'DrugCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    patientRef: {
      displayName: 'PatientRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    prescriptionId: {
      displayName: 'PrescriptionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a prescription as involving a controlled substance, escalating it to safety-critical governance.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly controlledSubstance?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageInstructions: ActionParam.PrimitiveType<'string'>;

    readonly drugCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly patientRef: ActionParam.PrimitiveType<'string'>;

    readonly prescriptionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a prescription as involving a controlled substance, escalating it to safety-critical governance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagControlledSubstance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagControlledSubstance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a prescription as involving a controlled substance, escalating it to safety-critical governance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"boolean">} [controlledSubstance]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dosageInstructions
 * @param {ActionParam.PrimitiveType<"string">} drugCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} patientRef
 * @param {ActionParam.PrimitiveType<"string">} prescriptionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagControlledSubstance extends ActionDefinition<flagControlledSubstance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagControlledSubstance';
    description: 'Marks a prescription as involving a controlled substance, escalating it to safety-critical governance.';
    displayName: 'Flag Controlled Substance';
    modifiedEntities: {
      PrescriptionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagControlledSubstance.ParamsDefinition;
    rid: 'ri.action.flag-controlled-substance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-controlled-substance';

    signatures: flagControlledSubstance.Signatures;
  };
  apiName: 'flagControlledSubstance';
  type: 'action';
  unsanitizedApiName: 'flag-controlled-substance';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagControlledSubstance: flagControlledSubstance = {
  apiName: 'flagControlledSubstance',
  type: 'action',
  unsanitizedApiName: 'flag-controlled-substance',
  osdkMetadata: $osdkMetadata,
};
