import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDispensingGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateLevel: {
      displayName: 'GateLevel';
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
    governedByPractitionerId: {
      displayName: 'GovernedByPractitionerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requiresSignOff: {
      displayName: 'RequiresSignOff';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Pharmacist approves a high or safety-critical dispensing gate, allowing the robot to proceed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governedByPractitionerId: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiresSignOff: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pharmacist approves a high or safety-critical dispensing gate, allowing the robot to proceed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDispensingGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDispensingGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pharmacist approves a high or safety-critical dispensing gate, allowing the robot to proceed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governedByPractitionerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} requiresSignOff
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveDispensingGate extends ActionDefinition<approveDispensingGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDispensingGate';
    description: 'Pharmacist approves a high or safety-critical dispensing gate, allowing the robot to proceed.';
    displayName: 'Approve Dispensing Gate';
    modifiedEntities: {
      GovernorGate: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDispensingGate.ParamsDefinition;
    rid: 'ri.action.approve-dispensing-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-dispensing-gate';

    signatures: approveDispensingGate.Signatures;
  };
  apiName: 'approveDispensingGate';
  type: 'action';
  unsanitizedApiName: 'approve-dispensing-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDispensingGate: approveDispensingGate = {
  apiName: 'approveDispensingGate',
  type: 'action',
  unsanitizedApiName: 'approve-dispensing-gate',
  osdkMetadata: $osdkMetadata,
};
