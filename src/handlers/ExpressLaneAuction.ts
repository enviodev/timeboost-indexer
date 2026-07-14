import { indexer, type AuctionRound, type ExpressLaneAssignment, type DepositEvent, type WithdrawalInitiatedEvent, type WithdrawalFinalizedEvent, type TransferorSet, type ReservePriceUpdate, type MinReservePriceUpdate, type BeneficiaryUpdate, type AuctionConfig } from "envio";

function eventId(event: { block: { number: number }; logIndex: number }): string {
  return `${event.block.number}-${event.logIndex}`;
}

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "AuctionResolved" },
  async ({ event, context }) => {
  const entity: AuctionRound = {
    id: event.params.round.toString(),
    round: event.params.round,
    isMultiBidAuction: event.params.isMultiBidAuction,
    firstPriceBidder: event.params.firstPriceBidder.toString(),
    firstPriceExpressLaneController: event.params.firstPriceExpressLaneController.toString(),
    firstPriceAmount: event.params.firstPriceAmount,
    price: event.params.price,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.AuctionRound.set(entity);
}
);

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "SetExpressLaneController" },
  async ({ event, context }) => {
  const entity: ExpressLaneAssignment = {
    id: eventId(event),
    round: event.params.round,
    previousController: event.params.previousExpressLaneController.toString(),
    newController: event.params.newExpressLaneController.toString(),
    transferor: event.params.transferor.toString(),
    startTimestamp: event.params.startTimestamp,
    endTimestamp: event.params.endTimestamp,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.ExpressLaneAssignment.set(entity);
}
);

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "Deposit" },
  async ({ event, context }) => {
  const entity: DepositEvent = {
    id: eventId(event),
    account: event.params.account.toString(),
    amount: event.params.amount,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.DepositEvent.set(entity);
}
);

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "WithdrawalInitiated" },
  async ({ event, context }) => {
  const entity: WithdrawalInitiatedEvent = {
    id: eventId(event),
    account: event.params.account.toString(),
    withdrawalAmount: event.params.withdrawalAmount,
    roundWithdrawable: event.params.roundWithdrawable,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.WithdrawalInitiatedEvent.set(entity);
}
);

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "WithdrawalFinalized" },
  async ({ event, context }) => {
  const entity: WithdrawalFinalizedEvent = {
    id: eventId(event),
    account: event.params.account.toString(),
    withdrawalAmount: event.params.withdrawalAmount,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.WithdrawalFinalizedEvent.set(entity);
}
);

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "SetTransferor" },
  async ({ event, context }) => {
  const entity: TransferorSet = {
    id: eventId(event),
    expressLaneController: event.params.expressLaneController.toString(),
    transferor: event.params.transferor.toString(),
    fixedUntilRound: event.params.fixedUntilRound,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.TransferorSet.set(entity);
}
);

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "SetReservePrice" },
  async ({ event, context }) => {
  const entity: ReservePriceUpdate = {
    id: eventId(event),
    oldReservePrice: event.params.oldReservePrice,
    newReservePrice: event.params.newReservePrice,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.ReservePriceUpdate.set(entity);

  // Update singleton config
  let config = await context.AuctionConfig.get("config");
  context.AuctionConfig.set({
    id: "config",
    reservePrice: event.params.newReservePrice,
    minReservePrice: config?.minReservePrice ?? 0n,
    beneficiary: config?.beneficiary ?? "",
  });
}
);

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "SetMinReservePrice" },
  async ({ event, context }) => {
  const entity: MinReservePriceUpdate = {
    id: eventId(event),
    oldPrice: event.params.oldPrice,
    newPrice: event.params.newPrice,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.MinReservePriceUpdate.set(entity);

  // Update singleton config
  let config = await context.AuctionConfig.get("config");
  context.AuctionConfig.set({
    id: "config",
    reservePrice: config?.reservePrice ?? 0n,
    minReservePrice: event.params.newPrice,
    beneficiary: config?.beneficiary ?? "",
  });
}
);

indexer.onEvent(
  { contract: "ExpressLaneAuction", event: "SetBeneficiary" },
  async ({ event, context }) => {
  const entity: BeneficiaryUpdate = {
    id: eventId(event),
    oldBeneficiary: event.params.oldBeneficiary.toString(),
    newBeneficiary: event.params.newBeneficiary.toString(),
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
  };
  context.BeneficiaryUpdate.set(entity);

  // Update singleton config
  let config = await context.AuctionConfig.get("config");
  context.AuctionConfig.set({
    id: "config",
    reservePrice: config?.reservePrice ?? 0n,
    minReservePrice: config?.minReservePrice ?? 0n,
    beneficiary: event.params.newBeneficiary.toString(),
  });
}
);
